export interface InvoiceData {
  company: {
    name: string;
    address: string;
    phone: string;
    email: string;
    legal_1: string;
  };
  customer: {
    name: string;
    address_chantier: string;
    email: string;
    phone: string;
  };
  invoice_meta: {
    invoice_number: string;
    date: string;
    commercial: string;
    qpv_number?: string;
  };
  items: Array<{
    description: string;
    pu_ht: string;
    tva: string;
    qte: number | string;
    total_ht: string;
  }>;
  totals: {
    total_ht: string;
    total_tva: string;
    tva_rate: string;
    tva_amount: string;
    total_ttc: string;
    montant_total: string;
  };
  footer_terms: string;
  footer_legal: string;
}

function esc(t: string): string {
  return String(t)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function nl2br(t: string): string {
  return esc(t).replace(/\n/g, "<br/>");
}

function splitDesc(desc: string): { title: string; sub: string } {
  const i = desc.indexOf("\n");
  if (i === -1) return { title: desc, sub: "" };
  return { title: desc.slice(0, i).trim(), sub: desc.slice(i + 1).trim() };
}

export function generateInvoiceHtml(
  data: InvoiceData,
  logoRgeSrc = "",
  logoCentraleSrc = ""
): string {
  const { company, customer, invoice_meta, items, totals, footer_terms, footer_legal } = data;
  const qpv = esc(invoice_meta.qpv_number ?? "QPV/77915");

  const companyLines = [
    ...company.address.split("\n"),
    company.phone,
    company.email,
    ...company.legal_1.split("\n"),
  ];

  const itemRows = items
    .map((item) => {
      const { title, sub } = splitDesc(item.description);
      return `
    <tr>
      <td style="padding:10px 10px 10px 0; vertical-align:top; border-bottom:1px solid #eee;">
        <div style="font-weight:700; font-size:11px; color:#111;">${esc(title)}</div>
        ${sub ? `<div style="font-size:10.5px; color:#555; line-height:1.4; margin-top:3px;">${nl2br(sub)}</div>` : ""}
      </td>
      <td style="padding:10px 10px; text-align:center; font-size:11px; color:#111; white-space:nowrap; border-bottom:1px solid #eee; vertical-align:top;">${esc(item.pu_ht)}</td>
      <td style="padding:10px 10px; text-align:center; font-size:11px; color:#111; border-bottom:1px solid #eee; vertical-align:top;">${esc(String(item.tva))}</td>
      <td style="padding:10px 10px; text-align:center; font-size:11px; color:#111; border-bottom:1px solid #eee; vertical-align:top;">${esc(String(item.qte))}</td>
      <td style="padding:10px 0 10px 10px; text-align:right; font-size:11px; color:#111; white-space:nowrap; border-bottom:1px solid #eee; vertical-align:top;">${esc(item.total_ht)}</td>
    </tr>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8"/>
<title>Facture ${esc(invoice_meta.invoice_number)}</title>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 11px;
    color: #333;
    background: #fff;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .page {
    width: 210mm;
    min-height: 297mm;
    padding: 20px 15mm 20px 15mm;
    background: #fff;
    display: flex;
    flex-direction: column;
  }

  /* ── HEADER ── */
  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 30px;
  }

  .co-name {
    font-size: 14px;
    font-weight: 700;
    color: #333;
    margin-bottom: 4px;
  }

  .co-line {
    font-size: 11px;
    color: #555;
    line-height: 1.5;
  }

  .header-logos {
    display: flex;
    align-items: flex-start;
    gap: 50px;
    margin-top: -8px;
  }

  .logo-rge-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 6px;
  }

  .logo-rge-box {
    border: 1px solid #e5e5e5;
    border-radius: 4px;
    padding: 6px 10px;
    background: #fff;
  }

  .logo-rge { height: 55px; width: auto; object-fit: contain; display: block; }
  .logo-main { height: 105px; width: auto; object-fit: contain; display: block; margin-top: -6px; }

  .qpv-text {
    font-size: 9px;
    color: #888;
    margin-top: 14px;
    text-align: center;
  }

  /* ── CUSTOMER ── */
  .cust-wrap {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 20px;
    margin-bottom: 30px;
  }

  .cust-left { flex: 1; }

  .cust-label {
    font-size: 11px;
    font-weight: 700;
    color: #777;
    margin-bottom: 4px;
  }

  .cust-detail {
    font-size: 11px;
    color: #888;
    line-height: 1.5;
  }

  .cust-box {
    width: 240px;
    background: #f2f2f2;
    padding: 15px;
  }

  .cust-box-name {
    font-size: 12px;
    font-weight: 700;
    color: #111;
    margin-bottom: 5px;
  }

  .cust-box-addr {
    font-size: 11px;
    color: #111;
    line-height: 1.5;
  }

  /* ── BANNER ── */
  .banner {
    background: #9bc2e6;
    padding: 10px 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }

  .banner-left  { font-size: 14px; color: #111; font-weight: 700; }
  .banner-right { font-size: 14px; color: #111; font-weight: 700; }

  .banner-sub {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 15px;
    font-size: 11px;
    color: #333;
    margin-bottom: 25px;
  }
  
  .banner-sub-left { flex: 1; }
  .banner-sub-center { flex: 2; text-align: center; font-weight: 700; }
  .banner-sub-right { flex: 1; }

  /* ── TABLE ── */
  .inv-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 25px;
  }

  .inv-table thead tr {
    border-top: 2px solid #9bc2e6;
    border-bottom: 2px solid #9bc2e6;
  }

  .inv-table thead th {
    font-size: 11px;
    font-weight: 700;
    color: #111;
    padding: 10px 10px 10px 0;
    text-align: left;
    text-transform: uppercase;
  }
  
  .inv-table thead th:last-child {
    padding-right: 0;
  }

  .th-r { text-align: right !important; }
  .th-c { text-align: center !important; }

  /* ── TOTALS ── */
  .totals-full-wrap {
    width: 100%;
    margin-bottom: 30px;
    font-size: 12px;
  }

  .totals-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 0;
  }

  .totals-ht {
    border-top: 2px solid #9bc2e6;
    border-bottom: 1px solid #eee;
  }

  .ttl-label-full { font-weight: 700; color: #111; }
  .ttl-val-full   { font-weight: 700; color: #111; }

  .tva-details {
    padding: 12px 0 15px 30px;
    font-size: 10px;
    color: #111;
  }

  .tva-details-header {
    font-weight: 700;
    margin-bottom: 8px;
  }

  .totals-ttc-row {
    border-top: 2px solid #9bc2e6;
  }

  .totals-grand-row {
    background: #eaf3fa;
    border-top: 2px solid #9bc2e6;
    border-bottom: 2px solid #9bc2e6;
    padding: 10px 10px;
    margin-top: 0;
  }
  
  .totals-grand-row .ttl-label-full,
  .totals-grand-row .ttl-val-full {
    color: #2b5c8f;
    font-size: 14px;
    text-transform: uppercase;
  }

  /* ── FOOTER ── */
  .footer-terms {
    font-size: 9px;
    color: #555;
    line-height: 1.5;
    margin-bottom: 15px;
  }

  .legal-footer {
    margin-top: auto;
    text-align: center;
    font-size: 9px;
    color: #888;
    line-height: 1.4;
  }
</style>
</head>
<body>
<div class="page">

  <!-- HEADER -->
  <div class="header">
    <div>
      <div class="co-name">${esc(company.name)}</div>
      ${companyLines.map((l) => `<div class="co-line">${esc(l)}</div>`).join("")}
    </div>

    <div class="header-logos">
      <div class="logo-rge-wrap">
        ${logoRgeSrc ? `
        <div class="logo-rge-box">
          <img src="${logoRgeSrc}" class="logo-rge" alt="RGE"/>
        </div>` : ""}
        <div class="qpv-text">${qpv}</div>
      </div>
      ${logoCentraleSrc ? `<img src="${logoCentraleSrc}" class="logo-main" alt="LA CENTRALE"/>` : ""}
    </div>
  </div>

  <!-- CUSTOMER -->
  <div class="cust-wrap">
    <div class="cust-left">
      <div class="cust-label">Adresse chantier</div>
      <div class="cust-detail">
        ${nl2br(customer.address_chantier)}<br/><br/>
        ${esc(customer.email)}<br/>
        ${esc(customer.phone)}
      </div>
    </div>
    <div class="cust-box">
      <div class="cust-box-name">${esc(customer.name)}</div>
      <div class="cust-box-addr">${nl2br(customer.address_chantier)}</div>
    </div>
  </div>

  <!-- BANNER -->
  <div class="banner">
    <div class="banner-left">FACTURE n° ${esc(invoice_meta.invoice_number)}</div>
    <div class="banner-right">DATE : ${esc(invoice_meta.date)}</div>
  </div>
  <div class="banner-sub">
    <div class="banner-sub-left">du ${esc(invoice_meta.date)}</div>
    <div class="banner-sub-center">Commercial : ${esc(invoice_meta.commercial)}</div>
    <div class="banner-sub-right"></div>
  </div>

  <!-- TABLE -->
  <table class="inv-table">
    <thead>
      <tr>
        <th style="width:45%">DESCRIPTION</th>
        <th class="th-c" style="width:15%">PU HT</th>
        <th class="th-c" style="width:15%">TVA</th>
        <th class="th-c" style="width:10%">QTE</th>
        <th class="th-r" style="width:15%">TOTAL HT</th>
      </tr>
    </thead>
    <tbody>
      ${itemRows}
    </tbody>
  </table>

  <!-- TOTALS -->
  <div class="totals-full-wrap">
    <div class="totals-row totals-ht">
      <span class="ttl-label-full">Total HT</span>
      <span class="ttl-val-full">${esc(totals.total_ht)}</span>
    </div>
    <div class="totals-row">
      <span class="ttl-label-full">Total TVA</span>
      <span class="ttl-val-full">${esc(totals.total_tva)}</span>
    </div>
    
    <div class="tva-details">
      <div class="tva-details-header">
        <span style="width: 100px; display: inline-block;">TVA</span>
        <span>Montant TVA</span>
      </div>
      <div class="tva-details-row">
        <span style="width: 100px; display: inline-block;">${esc(totals.tva_rate)}</span>
        <span>${esc(totals.tva_amount)}</span>
      </div>
    </div>

    <div class="totals-row totals-ttc-row">
      <span class="ttl-label-full">Total TTC</span>
      <span class="ttl-val-full">${esc(totals.total_ttc)}</span>
    </div>
    
    <div class="totals-row totals-grand-row">
      <span class="ttl-label-full">MONTANT TOTAL</span>
      <span class="ttl-val-full">${esc(totals.montant_total)}</span>
    </div>
  </div>

  <!-- FOOTER -->
  <div class="footer-terms">${nl2br(footer_terms)}</div>
  <div class="legal-footer">${nl2br(footer_legal)}</div>

</div>
</body>
</html>`;
}
