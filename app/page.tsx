"use client";

import { useState, useCallback, useEffect } from "react";
import { ITEM_CATALOG, formatCatalogPrice, type CatalogItem } from "../lib/itemCatalog";

// ─── Types ───────────────────────────────────────────────────────────────────
interface InvoiceItem {
  description: string;
  sub_description: string;
  pu_ht: string;
  tva: string;
  qte: string;
  total_ht: string;
}

interface CompanyData {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  legal_1: string;
}

interface CustomerData {
  id: string;
  name: string;
  address_chantier: string;
  email: string;
  phone: string;
}

// ─── Price helpers ────────────────────────────────────────────────────────────
function parsePrice(s: string): number {
  const cleaned = s.replace(/\s/g, "").replace("€", "").replace(",", ".");
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
}

function formatPrice(n: number): string {
  return n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
}

function parseTvaRate(s: string): number {
  const n = parseFloat(s.replace("%", "").replace(",", "."));
  return isNaN(n) ? 0 : n / 100;
}

function calcTotals(items: InvoiceItem[]) {
  let totalHt = 0;
  items.forEach((item) => {
    const pu = parsePrice(item.pu_ht);
    const qte = parseFloat(item.qte) || 0;
    totalHt += pu * qte;
  });
  const tvaRate = items.length > 0 ? parseTvaRate(items[0].tva) : 0.2;
  const totalTva = totalHt * tvaRate;
  const totalTtc = totalHt + totalTva;
  return {
    total_ht: formatPrice(totalHt),
    total_tva: formatPrice(totalTva),
    tva_rate: `${Math.round(tvaRate * 100)}%`,
    tva_amount: formatPrice(totalTva),
    total_ttc: formatPrice(totalTtc),
    montant_total: formatPrice(totalTtc),
  };
}

// ─── Date helpers ─────────────────────────────────────────────────────────────
function toInputDate(fr: string): string {
  // "23/06/2026" → "2026-06-23"
  const parts = fr.split("/");
  if (parts.length === 3) return `${parts[2]}-${parts[1]}-${parts[0]}`;
  return "";
}

function toFrDate(iso: string): string {
  // "2026-06-23" → "23/06/2026"
  const parts = iso.split("-");
  if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
  return iso;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

// ─── Default data ─────────────────────────────────────────────────────────────
const DEFAULT_ITEMS: InvoiceItem[] = [
  {
    description: "Cablage triphasé",
    sub_description: "Câblage de votre installation photovoltaïque pour un compteur triphasé",
    pu_ht: "833,33 €",
    tva: "20.00%",
    qte: "1",
    total_ht: "833,33 €",
  },
  {
    description: "CENTRALE PHOTOVOLTAIQUE Francilienne 4KWc",
    sub_description:
      "Kit 8 panneaux 500 Wc modules Francilienne Monocristallin\nPuissance totale de l'installation : 4 Kwc",
    pu_ht: "21 583,34 €",
    tva: "20.00%",
    qte: "1",
    total_ht: "21 583,34 €",
  },
  {
    description: "Panneau Photovoltaïque Francilienne 500 Wc Bifacial Bi-Verre",
    sub_description: "",
    pu_ht: "0,00 €",
    tva: "20.00%",
    qte: "8",
    total_ht: "0,00 €",
  },
];

const DEFAULT_COMPANY: CompanyData = {
  id: "default",
  name: "LA CENTRALE DE L'ENERGIE",
  address: "13 Rue Chevreul\n94700 MAISONS-ALFORT",
  phone: "N Tél.: 0805 29 06 00",
  email: "contact@lacentraledelenergie.com",
  legal_1:
    "SAS au capital de 50 000,00 €\nRCS 929605491\nTVA FR40929605491\nSIRET 92960549100018\nN° Orias",
};

const DEFAULT_FOOTER_TERMS =
  "Date d'échéance : J+30\nSi vous avez souscrit un financement par le biais de nos services, cette facture est émise à titre informatif et n'est pas à régler directement. Le paiement sera effectué conformément aux modalités convenues avec notre partenaire financier.\nPénalités de retard : Pénalités de retard : trois fois le taux annuel d'intérêt légal en vigueur calculé depuis la date d'échéance jusqu'à complet paiement du prix.\nMontant des indemnités forfaitaires pour frais de recouvrement : Indemnité forfaitaire pour frais de recouvrement en cas de retard de paiement : 40 €\nEscompte pour règlement anticipé : Aucun escompte accordé pour paiement anticipé";

const DEFAULT_FOOTER_LEGAL =
  "LA CENTRALE DE L'ENERGIE 13 Rue Chevreul 94700 MAISONS-ALFORT\nSAS au capital de 50 000,00 EUR - RCS 929605491 - SIRET 92960549100018 - N de TVA intracommunautaire FR40929605491\nTel: 0 805 29 06 00  Email: contact@lacentraledelenergie.com\nAssurance de responsabilité décennale souscrite auprès de QBE France - Paris La Défense. Contrat n° : 037.0012525-5178753.";

// ─── Storage helpers ──────────────────────────────────────────────────────────
const STORAGE_CUSTOMERS = "invoice_saved_customers";
const STORAGE_COMPANY = "invoice_saved_company";
const STORAGE_COMPANIES = "invoice_saved_companies_list";
const STORAGE_LOGOS = "invoice_saved_logos";

function loadSavedLogos(): { logoRge: string; logoCentrale: string } {
  try {
    const raw = localStorage.getItem(STORAGE_LOGOS);
    return raw ? JSON.parse(raw) : { logoRge: "", logoCentrale: "" };
  } catch {
    return { logoRge: "", logoCentrale: "" };
  }
}

function saveLogos(logos: { logoRge: string; logoCentrale: string }) {
  localStorage.setItem(STORAGE_LOGOS, JSON.stringify(logos));
}

function loadSavedCustomers(): CustomerData[] {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOMERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveSavedCustomers(list: CustomerData[]) {
  localStorage.setItem(STORAGE_CUSTOMERS, JSON.stringify(list));
}

function loadSavedCompanies(): CompanyData[] {
  try {
    const rawList = localStorage.getItem(STORAGE_COMPANIES);
    if (rawList) return JSON.parse(rawList);
    // Migration from old single company:
    const raw = localStorage.getItem(STORAGE_COMPANY);
    if (raw) {
       const old = JSON.parse(raw);
       if (!Array.isArray(old) && old.name) {
         return [{...old, id: "migrated"}];
       }
    }
    return [DEFAULT_COMPANY];
  } catch {
    return [DEFAULT_COMPANY];
  }
}

function saveSavedCompanies(list: CompanyData[]) {
  localStorage.setItem(STORAGE_COMPANIES, JSON.stringify(list));
}

function loadSavedCompany(): CompanyData {
  try {
    const raw = localStorage.getItem(STORAGE_COMPANY);
    return raw ? JSON.parse(raw) : DEFAULT_COMPANY;
  } catch {
    return DEFAULT_COMPANY;
  }
}

function saveCompanyToStorage(c: CompanyData) {
  localStorage.setItem(STORAGE_COMPANY, JSON.stringify(c));
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function InvoiceBuilder() {
  const [company, setCompany] = useState<CompanyData>(DEFAULT_COMPANY);
  const [customer, setCustomer] = useState<CustomerData>({
    id: "",
    name: "",
    address_chantier: "",
    email: "",
    phone: "",
  });
  const [invoiceMeta, setInvoiceMeta] = useState({
    invoice_number: "FA-175-2026-009",
    date: todayIso(),
    commercial: "ALEXANDRE MORVAN",
    qpv_number: "QPV/77915",
  });
  const [items, setItems] = useState<InvoiceItem[]>(DEFAULT_ITEMS);
  const [footerTerms, setFooterTerms] = useState(DEFAULT_FOOTER_TERMS);
  const [footerLegal, setFooterLegal] = useState(DEFAULT_FOOTER_LEGAL);
  const [logos, setLogos] = useState({ logoRge: "", logoCentrale: "" });
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState("company");
  const [savedCustomers, setSavedCustomers] = useState<CustomerData[]>([]);
  const [savedCompanies, setSavedCompanies] = useState<CompanyData[]>([]);
  const [companySaved, setCompanySaved] = useState(false);
  const [customerSaved, setCustomerSaved] = useState(false);
  const [toast, setToast] = useState("");
  // Catalog state
  const [catalogCategory, setCatalogCategory] = useState(ITEM_CATALOG[0].id);
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogSelected, setCatalogSelected] = useState<Record<string, boolean>>({});
  const [catalogQty, setCatalogQty] = useState<Record<string, string>>({});

  // Load from localStorage on mount
  useEffect(() => {
    setSavedCustomers(loadSavedCustomers());
    setSavedCompanies(loadSavedCompanies());
    setCompany(loadSavedCompany());
    setLogos(loadSavedLogos());
  }, []);

  // Auto-recalculate totals on item change
  const totals = calcTotals(items);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  // ── Company ──
  const updateCompany = (field: keyof CompanyData, val: string) =>
    setCompany((p) => ({ ...p, [field]: val }));

  // ── Logo upload ──
  const handleLogoUpload = (field: "logoRge" | "logoCentrale", file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setLogos((p) => {
        const updated = { ...p, [field]: result };
        saveLogos(updated);
        return updated;
      });
    };
    reader.readAsDataURL(file);
  };

  const clearLogo = (field: "logoRge" | "logoCentrale") => {
    setLogos((p) => {
      const updated = { ...p, [field]: "" };
      saveLogos(updated);
      return updated;
    });
    showToast("🗑️ Logo cleared — default will be used");
  };

  const handleSaveCompany = () => {
    if (!company.name.trim()) return showToast("⚠️ Enter a company name first");
    const list = loadSavedCompanies().filter((c) => c.name !== company.name);
    const entry: CompanyData = { ...company, id: company.id || Date.now().toString() };
    if (entry.id === "default" || entry.id === "migrated") {
      entry.id = Date.now().toString(); // assign new ID for duplicates of default
    }
    const updated = [entry, ...list];
    saveSavedCompanies(updated);
    setSavedCompanies(updated);
    setCompany(entry);
    saveCompanyToStorage(entry);
    setCompanySaved(true);
    setTimeout(() => setCompanySaved(false), 2000);
    showToast(`✅ Company "${company.name}" saved!`);
  };

  const handleSelectCompany = (id: string) => {
    if (!id) return;
    const found = savedCompanies.find((c) => c.id === id);
    if (found) {
      setCompany(found);
      saveCompanyToStorage(found);
    }
  };

  const handleDeleteCompany = (id: string) => {
    const updated = savedCompanies.filter((c) => c.id !== id);
    saveSavedCompanies(updated);
    setSavedCompanies(updated);
    showToast("🗑️ Company deleted");
  };

  // ── Customer ──
  const updateCustomer = (field: keyof CustomerData, val: string) =>
    setCustomer((p) => ({ ...p, [field]: val }));

  const handleSaveCustomer = () => {
    if (!customer.name.trim()) return showToast("⚠️ Enter a customer name first");
    const list = loadSavedCustomers().filter((c) => c.name !== customer.name);
    const entry: CustomerData = { ...customer, id: Date.now().toString() };
    const updated = [entry, ...list];
    saveSavedCustomers(updated);
    setSavedCustomers(updated);
    setCustomerSaved(true);
    setTimeout(() => setCustomerSaved(false), 2000);
    showToast(`✅ Customer "${customer.name}" saved!`);
  };

  const handleSelectCustomer = (id: string) => {
    if (!id) return;
    const found = savedCustomers.find((c) => c.id === id);
    if (found) setCustomer(found);
  };

  const handleDeleteCustomer = (id: string) => {
    const updated = savedCustomers.filter((c) => c.id !== id);
    saveSavedCustomers(updated);
    setSavedCustomers(updated);
    showToast("🗑️ Customer deleted");
  };

  // ── Items ──
  const updateItem = (i: number, field: keyof InvoiceItem, val: string) => {
    setItems((prev) => {
      const copy = [...prev];
      copy[i] = { ...copy[i], [field]: val };
      // auto-recalc total_ht for this row
      if (field === "pu_ht" || field === "qte") {
        const pu = parsePrice(field === "pu_ht" ? val : copy[i].pu_ht);
        const qte = parseFloat(field === "qte" ? val : copy[i].qte) || 0;
        copy[i].total_ht = formatPrice(pu * qte);
      }
      return copy;
    });
  };

  const addItem = () =>
    setItems((p) => [
      ...p,
      { description: "", sub_description: "", pu_ht: "0,00 €", tva: "20.00%", qte: "1", total_ht: "0,00 €" },
    ]);

  const removeItem = (i: number) => setItems((p) => p.filter((_, idx) => idx !== i));

  // ── Generate PDF ──
  const handleGenerate = useCallback(async () => {
    setLoading(true);
    try {
      const apiItems = items.map((item) => ({
        description: item.sub_description
          ? `${item.description}\n${item.sub_description}`
          : item.description,
        pu_ht: item.pu_ht,
        tva: item.tva,
        qte: item.qte,
        total_ht: item.total_ht,
      }));

      const payload = {
        company,
        customer: {
          name: customer.name,
          address_chantier: customer.address_chantier,
          email: customer.email,
          phone: customer.phone,
        },
        invoice_meta: {
          ...invoiceMeta,
          date: toFrDate(invoiceMeta.date),
        },
        items: apiItems,
        totals,
        footer_terms: footerTerms,
        footer_legal: footerLegal,
        // Only send if user uploaded custom logos
        ...(logos.logoRge ? { logoRge: logos.logoRge } : {}),
        ...(logos.logoCentrale ? { logoCentrale: logos.logoCentrale } : {}),
      };

      const res = await fetch("/api/generate-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to generate PDF");

      const blob = await res.blob();
      const fileName = `Facture_${invoiceMeta.invoice_number || "invoice"}_${(customer.name || "client").replace(/\s+/g, "_")}.pdf`;
      
      // Use window.URL for reliability and append anchor to DOM
      const url = window.URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.setAttribute("download", fileName);
      document.body.appendChild(a);
      a.click();
      // Delay revoke so browser has time to start download
      setTimeout(() => {
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }, 3000);
      showToast("✅ PDF downloaded!");
    } catch (err) {
      showToast("❌ Error: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setLoading(false);
    }
  }, [company, customer, invoiceMeta, items, totals, footerTerms, footerLegal]);

  // ─────────────────────────────────────────────────────────────────────────────

  // ── Catalog helpers ──
  const toggleCatalogItem = (id: string) => {
    setCatalogSelected(prev => ({ ...prev, [id]: !prev[id] }));
    setCatalogQty(prev => ({ ...prev, [id]: prev[id] || "1" }));
  };

  const handleAddCatalogToInvoice = () => {
    const toAdd: typeof items = [];
    ITEM_CATALOG.forEach(cat => {
      cat.items.forEach((item: CatalogItem) => {
        if (catalogSelected[item.id]) {
          const qty = catalogQty[item.id] || "1";
          const pu = item.pu_ht;
          const qteNum = parseFloat(qty) || 1;
          toAdd.push({
            description: item.description,
            sub_description: item.sub_description,
            pu_ht: formatCatalogPrice(pu),
            tva: `${item.tva}.00%`,
            qte: qty,
            total_ht: formatCatalogPrice(pu * qteNum),
          });
        }
      });
    });
    if (toAdd.length === 0) return showToast("⚠️ Select at least one item");
    setItems(prev => [...prev, ...toAdd]);
    setCatalogSelected({});
    setCatalogQty({});
    showToast(`✅ ${toAdd.length} item(s) added to invoice`);
    setActiveSection("items");
  };

  const selectedCount = Object.values(catalogSelected).filter(Boolean).length;

  const sections = [
    { id: "catalog", label: "📋 Catalog" },
    { id: "company", label: "🏢 Company" },
    { id: "customer", label: "👤 Customer" },
    { id: "invoice", label: "🧾 Invoice Info" },
    { id: "items", label: "📦 Line Items" },
    { id: "totals", label: "💶 Totals" },
    { id: "footer", label: "📝 Footer" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1a3050 50%, #0f172a 100%)", fontFamily: "'Inter', Arial, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(59,130,246,0.4); } 50% { box-shadow: 0 0 0 6px rgba(59,130,246,0); } }
        * { box-sizing: border-box; }
        .catalog-item-card { transition: all 0.15s; cursor: pointer; }
        .catalog-item-card:hover { border-color: rgba(59,130,246,0.5) !important; background: rgba(59,130,246,0.06) !important; }
        .catalog-item-card.selected { border-color: rgba(59,130,246,0.7) !important; background: rgba(59,130,246,0.12) !important; }
        .cat-tab { transition: all 0.15s; cursor: pointer; border: none; font-family: Inter, Arial, sans-serif; }
        .cat-tab:hover { background: rgba(255,255,255,0.08) !important; }
        .qty-input { width: 64px !important; text-align: center; padding: 6px 8px !important; font-size: 14px !important; font-weight: 700 !important; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: rgba(255,255,255,0.03); }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
        input, textarea, select {
          width: 100%;
          background: rgba(255,255,255,0.07);
          border: 1.5px solid rgba(255,255,255,0.10);
          border-radius: 8px;
          color: #f1f5f9;
          padding: 10px 14px;
          font-size: 13px;
          font-family: Inter, Arial, sans-serif;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          resize: vertical;
        }
        input[type="date"] { color-scheme: dark; cursor: pointer; }
        input:focus, textarea:focus, select:focus {
          border-color: rgba(59,130,246,0.7);
          box-shadow: 0 0 0 3px rgba(59,130,246,0.12);
          background: rgba(255,255,255,0.09);
        }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.2); }
        select option { background: #1e3a5f; color: #f1f5f9; }
        label { display: block; font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.45); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.6px; }
        .btn { display: inline-flex; align-items: center; gap: 7px; border: none; border-radius: 8px; padding: 9px 18px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.18s; font-family: Inter, Arial, sans-serif; }
        .btn-primary { background: linear-gradient(135deg, #3b82f6, #06b6d4); color: #fff; box-shadow: 0 4px 15px rgba(59,130,246,0.3); }
        .btn-primary:hover { box-shadow: 0 6px 20px rgba(59,130,246,0.5); transform: translateY(-1px); }
        .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .btn-success { background: linear-gradient(135deg, #10b981, #059669); color: #fff; box-shadow: 0 4px 15px rgba(16,185,129,0.3); }
        .btn-success:hover { box-shadow: 0 6px 20px rgba(16,185,129,0.4); transform: translateY(-1px); }
        .btn-danger { background: rgba(239,68,68,0.15); color: #f87171; border: 1px solid rgba(239,68,68,0.3); }
        .btn-danger:hover { background: rgba(239,68,68,0.25); }
        .btn-ghost { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.7); border: 1px solid rgba(255,255,255,0.1); }
        .btn-ghost:hover { background: rgba(255,255,255,0.1); }
        .card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 20px; margin-bottom: 16px; animation: slideUp 0.3s ease; }
        .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        .total-chip { display: flex; justify-content: space-between; align-items: center; padding: 10px 16px; border-radius: 8px; margin-bottom: 8px; }
        .badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; }
      `}</style>

      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, background: "#1e3a5f", border: "1px solid rgba(59,130,246,0.4)", color: "#e2e8f0", padding: "12px 20px", borderRadius: 10, boxShadow: "0 8px 30px rgba(0,0,0,0.4)", animation: "fadeIn 0.3s ease", fontWeight: 600, fontSize: 13 }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <header style={{ background: "rgba(0,0,0,0.3)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg, #3b82f6, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🧾</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 18, letterSpacing: "-0.5px" }}>Invoice Builder</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>LA CENTRALE DE L'ENERGIE</div>
          </div>
        </div>
        <button className="btn btn-primary" onClick={handleGenerate} disabled={loading} style={{ padding: "11px 32px", fontSize: 14 }}>
          {loading ? (
            <><span style={{ display: "inline-block", width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Generating…</>
          ) : (
            <>⬇️ Generate PDF</>
          )}
        </button>
      </header>

      <div style={{ display: "flex", height: "calc(100vh - 64px)" }}>

        {/* Sidebar */}
        <aside style={{ width: 210, background: "rgba(0,0,0,0.2)", borderRight: "1px solid rgba(255,255,255,0.07)", padding: "20px 10px", flexShrink: 0, overflowY: "auto" }}>
          {sections.map((s) => (
            <button key={s.id} onClick={() => setActiveSection(s.id)} style={{ width: "100%", textAlign: "left", background: activeSection === s.id ? "rgba(59,130,246,0.2)" : "transparent", color: activeSection === s.id ? "#60a5fa" : "rgba(255,255,255,0.55)", border: activeSection === s.id ? "1px solid rgba(59,130,246,0.35)" : "1px solid transparent", borderRadius: 10, padding: "10px 14px", marginBottom: 5, cursor: "pointer", fontWeight: activeSection === s.id ? 700 : 400, fontSize: 13, transition: "all 0.15s", fontFamily: "Inter, Arial, sans-serif" }}>
              {s.label}
            </button>
          ))}
          <div style={{ marginTop: 20, padding: "0 4px" }}>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 16 }}>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Auto-calculated</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, lineHeight: 1.8 }}>
                <div>HT: <span style={{ color: "#60a5fa", fontWeight: 600 }}>{totals.total_ht}</span></div>
                <div>TVA: <span style={{ color: "#60a5fa", fontWeight: 600 }}>{totals.total_tva}</span></div>
                <div>TTC: <span style={{ color: "#34d399", fontWeight: 700 }}>{totals.total_ttc}</span></div>
              </div>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main style={{ flex: 1, overflowY: "auto", padding: "32px 40px" }}>

          {/* ── CATALOG ── */}
          {activeSection === "catalog" && (
            <div>
              <SectionHeader title="📋 Item Catalog" subtitle="Select items with real French market prices — just set the quantity">
                {selectedCount > 0 && (
                  <button className="btn btn-primary" onClick={handleAddCatalogToInvoice} style={{ animation: "pulse 1.5s infinite" }}>
                    ➕ Add {selectedCount} item{selectedCount > 1 ? "s" : ""} to Invoice
                  </button>
                )}
              </SectionHeader>

              {/* Category tabs */}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
                {ITEM_CATALOG.map(cat => (
                  <button
                    key={cat.id}
                    className="cat-tab"
                    onClick={() => setCatalogCategory(cat.id)}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 600,
                      background: catalogCategory === cat.id ? "linear-gradient(135deg,#3b82f6,#06b6d4)" : "rgba(255,255,255,0.06)",
                      color: catalogCategory === cat.id ? "#fff" : "rgba(255,255,255,0.6)",
                      border: catalogCategory === cat.id ? "none" : "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    {cat.emoji} {cat.label}
                  </button>
                ))}
              </div>

              {/* Search */}
              <div style={{ marginBottom: 20, position: "relative" }}>
                <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: "rgba(255,255,255,0.3)" }}>🔍</span>
                <input
                  value={catalogSearch}
                  onChange={e => setCatalogSearch(e.target.value)}
                  placeholder="Search items…"
                  style={{ paddingLeft: 36 }}
                />
              </div>

              {/* Selection banner */}
              {selectedCount > 0 && (
                <div style={{ marginBottom: 16, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 10, padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ color: "#93c5fd", fontWeight: 600, fontSize: 13 }}>✅ {selectedCount} item{selectedCount > 1 ? "s" : ""} selected</span>
                  <button className="btn btn-ghost" onClick={() => setCatalogSelected({})} style={{ fontSize: 11, padding: "4px 10px" }}>Clear all</button>
                </div>
              )}

              {/* Items grid */}
              {(() => {
                const cat = ITEM_CATALOG.find(c => c.id === catalogCategory);
                if (!cat) return null;
                const filtered = catalogSearch.trim()
                  ? cat.items.filter(it =>
                      it.description.toLowerCase().includes(catalogSearch.toLowerCase()) ||
                      it.sub_description.toLowerCase().includes(catalogSearch.toLowerCase())
                    )
                  : cat.items;
                return (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
                    {filtered.map(item => {
                      const isSelected = !!catalogSelected[item.id];
                      return (
                        <div
                          key={item.id}
                          className={`catalog-item-card${isSelected ? " selected" : ""}`}
                          style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1.5px solid rgba(255,255,255,0.08)",
                            borderRadius: 12,
                            padding: 16,
                            display: "flex",
                            flexDirection: "column",
                            gap: 10,
                          }}
                          onClick={() => toggleCatalogItem(item.id)}
                        >
                          <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                            {/* Checkbox */}
                            <div style={{
                              width: 20, height: 20, borderRadius: 5,
                              border: isSelected ? "2px solid #3b82f6" : "2px solid rgba(255,255,255,0.2)",
                              background: isSelected ? "#3b82f6" : "transparent",
                              flexShrink: 0, marginTop: 1,
                              display: "flex", alignItems: "center", justifyContent: "center",
                              transition: "all 0.15s",
                            }}>
                              {isSelected && <span style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>✓</span>}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ color: "#f1f5f9", fontWeight: 600, fontSize: 13, lineHeight: 1.3 }}>{item.description}</div>
                              {item.sub_description && (
                                <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, marginTop: 4, lineHeight: 1.4 }}>{item.sub_description}</div>
                              )}
                            </div>
                          </div>

                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                              <span style={{ background: "rgba(59,130,246,0.15)", color: "#60a5fa", fontWeight: 700, fontSize: 13, padding: "3px 10px", borderRadius: 20 }}>
                                {formatCatalogPrice(item.pu_ht)}
                              </span>
                              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>/ {item.unit}</span>
                              <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 11 }}>TVA {item.tva}%</span>
                            </div>

                            {/* Quantity input */}
                            {isSelected && (
                              <div style={{ display: "flex", alignItems: "center", gap: 6 }} onClick={e => e.stopPropagation()}>
                                <button
                                  onClick={() => setCatalogQty(prev => ({ ...prev, [item.id]: String(Math.max(1, (parseFloat(prev[item.id] || "1") || 1) - 1) ) }))}
                                  style={{ width: 24, height: 24, borderRadius: 6, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.07)", color: "#fff", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}
                                >−</button>
                                <input
                                  className="qty-input"
                                  type="number"
                                  min="1"
                                  value={catalogQty[item.id] || "1"}
                                  onChange={e => setCatalogQty(prev => ({ ...prev, [item.id]: e.target.value }))}
                                />
                                <button
                                  onClick={() => setCatalogQty(prev => ({ ...prev, [item.id]: String((parseFloat(prev[item.id] || "1") || 1) + 1) }))}
                                  style={{ width: 24, height: 24, borderRadius: 6, border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.07)", color: "#fff", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}
                                >+</button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    {filtered.length === 0 && (
                      <div style={{ gridColumn: "1/-1", textAlign: "center", color: "rgba(255,255,255,0.25)", padding: 40, fontSize: 14 }}>
                        No items match your search.
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Bottom add button */}
              {selectedCount > 0 && (
                <div style={{ marginTop: 24, display: "flex", justifyContent: "flex-end" }}>
                  <button className="btn btn-primary" onClick={handleAddCatalogToInvoice} style={{ padding: "12px 32px", fontSize: 14 }}>
                    ➕ Add {selectedCount} selected item{selectedCount > 1 ? "s" : ""} to Invoice
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ── COMPANY ── */}
          {activeSection === "company" && (
            <div>
              <SectionHeader title="🏢 Company Details" subtitle="Save companies and reuse them for future invoices">
                <button className="btn btn-success" onClick={handleSaveCompany}>
                  {companySaved ? "✅ Saved!" : "💾 Save Company"}
                </button>
              </SectionHeader>

              {/* Saved companies */}
              {savedCompanies.length > 0 && (
                <div className="card" style={{ marginBottom: 20 }}>
                  <label>Load Saved Company</label>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start", flexWrap: "wrap" }}>
                    {savedCompanies.map((c) => (
                      <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 8, padding: "6px 10px" }}>
                        <button onClick={() => handleSelectCompany(c.id)} style={{ background: "none", border: "none", color: "#93c5fd", cursor: "pointer", fontWeight: 600, fontSize: 13, fontFamily: "Inter, Arial, sans-serif" }}>
                          🏢 {c.name}
                        </button>
                        <button onClick={() => handleDeleteCompany(c.id)} style={{ background: "none", border: "none", color: "rgba(239,68,68,0.6)", cursor: "pointer", fontSize: 14 }} title="Delete">×</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="card">
                <div className="grid2" style={{ marginBottom: 16 }}>
                  <Field label="Company Name">
                    <input value={company.name} onChange={(e) => updateCompany("name", e.target.value)} />
                  </Field>
                  <Field label="Phone">
                    <input value={company.phone} onChange={(e) => updateCompany("phone", e.target.value)} />
                  </Field>
                </div>
                <Field label="Address (one line per row)" style={{ marginBottom: 16 }}>
                  <textarea rows={2} value={company.address} onChange={(e) => updateCompany("address", e.target.value)} />
                </Field>
                <Field label="Email" style={{ marginBottom: 16 }}>
                  <input value={company.email} onChange={(e) => updateCompany("email", e.target.value)} />
                </Field>
                <Field label="Legal Information (one line per row)">
                  <textarea rows={5} value={company.legal_1} onChange={(e) => updateCompany("legal_1", e.target.value)} />
                </Field>
              </div>

              {/* Logo upload */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <LogoUpload
                  label="Logo 1 — RGE QualiPV (left)"
                  value={logos.logoRge}
                  onChange={(f) => handleLogoUpload("logoRge", f)}
                  onClear={() => clearLogo("logoRge")}
                  fallbackNote="Default: logo1.png from /public"
                />
                <LogoUpload
                  label="Logo 2 — Company Logo (right)"
                  value={logos.logoCentrale}
                  onChange={(f) => handleLogoUpload("logoCentrale", f)}
                  onClear={() => clearLogo("logoCentrale")}
                  fallbackNote="Default: logo2.png from /public"
                />
              </div>
            </div>
          )}

          {/* ── CUSTOMER ── */}
          {activeSection === "customer" && (
            <div>
              <SectionHeader title="👤 Customer Details" subtitle="Save customers and reuse them for future invoices">
                <button className="btn btn-success" onClick={handleSaveCustomer}>
                  {customerSaved ? "✅ Saved!" : "💾 Save Customer"}
                </button>
              </SectionHeader>

              {/* Saved customers */}
              {savedCustomers.length > 0 && (
                <div className="card" style={{ marginBottom: 20 }}>
                  <label>Load Saved Customer</label>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start", flexWrap: "wrap" }}>
                    {savedCustomers.map((c) => (
                      <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 8, padding: "6px 10px" }}>
                        <button onClick={() => handleSelectCustomer(c.id)} style={{ background: "none", border: "none", color: "#93c5fd", cursor: "pointer", fontWeight: 600, fontSize: 13, fontFamily: "Inter, Arial, sans-serif" }}>
                          👤 {c.name}
                        </button>
                        <button onClick={() => handleDeleteCustomer(c.id)} style={{ background: "none", border: "none", color: "rgba(239,68,68,0.6)", cursor: "pointer", fontSize: 14 }} title="Delete">×</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="card">
                <div className="grid2" style={{ marginBottom: 16 }}>
                  <Field label="Customer Name">
                    <input value={customer.name} onChange={(e) => updateCustomer("name", e.target.value)} placeholder="Kenzo lazar" />
                  </Field>
                  <Field label="Email">
                    <input value={customer.email} onChange={(e) => updateCustomer("email", e.target.value)} placeholder="customer@email.com" />
                  </Field>
                </div>
                <Field label="Adresse Chantier (one line per row)" style={{ marginBottom: 16 }}>
                  <textarea rows={2} value={customer.address_chantier} onChange={(e) => updateCustomer("address_chantier", e.target.value)} placeholder={"14 Rue de la Course, 33000\nBordeaux"} />
                </Field>
                <Field label="Phone">
                  <input value={customer.phone} onChange={(e) => updateCustomer("phone", e.target.value)} placeholder="+33 6 48 64 29 12" />
                </Field>
              </div>
            </div>
          )}

          {/* ── INVOICE META ── */}
          {activeSection === "invoice" && (
            <div>
              <SectionHeader title="🧾 Invoice Information" />
              <div className="card">
                <div className="grid2" style={{ marginBottom: 16 }}>
                  <Field label="Invoice Number">
                    <input value={invoiceMeta.invoice_number} onChange={(e) => setInvoiceMeta((p) => ({ ...p, invoice_number: e.target.value }))} placeholder="FA-175-2026-111" />
                  </Field>
                  <Field label="Date">
                    <input
                      type="date"
                      value={invoiceMeta.date}
                      onChange={(e) => setInvoiceMeta((p) => ({ ...p, date: e.target.value }))}
                    />
                    {invoiceMeta.date && (
                      <div style={{ marginTop: 5, fontSize: 11, color: "rgba(255,255,255,0.35)" }}>
                        On PDF: <b style={{ color: "#60a5fa" }}>{toFrDate(invoiceMeta.date)}</b>
                      </div>
                    )}
                  </Field>
                  <Field label="Commercial">
                    <input value={invoiceMeta.commercial} onChange={(e) => setInvoiceMeta((p) => ({ ...p, commercial: e.target.value }))} />
                  </Field>
                  <Field label="QPV Number">
                    <input value={invoiceMeta.qpv_number} onChange={(e) => setInvoiceMeta((p) => ({ ...p, qpv_number: e.target.value }))} />
                  </Field>
                </div>
              </div>
            </div>
          )}

          {/* ── ITEMS ── */}
          {activeSection === "items" && (
            <div>
              <SectionHeader title="📦 Line Items" subtitle="PU HT × QTE = Total HT is auto-calculated">
              </SectionHeader>
              {items.map((item, i) => (
                <div key={i} className="card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <span style={{ color: "#60a5fa", fontWeight: 700, fontSize: 14 }}>Item {i + 1}</span>
                    {items.length > 1 && (
                      <button className="btn btn-danger" onClick={() => removeItem(i)} style={{ padding: "5px 12px", fontSize: 12 }}>Remove</button>
                    )}
                  </div>
                  <Field label="Title (displayed in bold)" style={{ marginBottom: 12 }}>
                    <input value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} />
                  </Field>
                  <Field label="Sub-description (smaller text below title)" style={{ marginBottom: 14 }}>
                    <textarea rows={2} value={item.sub_description} onChange={(e) => updateItem(i, "sub_description", e.target.value)} placeholder="Optional additional details..." />
                  </Field>
                  <div className="grid4">
                    <Field label="PU HT">
                      <input value={item.pu_ht} onChange={(e) => updateItem(i, "pu_ht", e.target.value)} placeholder="833,33 €" />
                    </Field>
                    <Field label="TVA">
                      <input value={item.tva} onChange={(e) => updateItem(i, "tva", e.target.value)} placeholder="20.00%" />
                    </Field>
                    <Field label="QTE">
                      <input value={item.qte} onChange={(e) => updateItem(i, "qte", e.target.value)} placeholder="1" />
                    </Field>
                    <Field label="Total HT (auto)">
                      <input value={item.total_ht} readOnly style={{ background: "rgba(59,130,246,0.08)", borderColor: "rgba(59,130,246,0.2)", color: "#93c5fd", cursor: "default" }} />
                    </Field>
                  </div>
                </div>
              ))}
              <button onClick={addItem} style={{ width: "100%", background: "rgba(59,130,246,0.07)", color: "#60a5fa", border: "2px dashed rgba(59,130,246,0.3)", borderRadius: 10, padding: "14px", cursor: "pointer", fontSize: 14, fontWeight: 600, transition: "all 0.2s", fontFamily: "Inter, Arial, sans-serif" }}>
                + Add Item
              </button>
            </div>
          )}

          {/* ── TOTALS ── */}
          {activeSection === "totals" && (
            <div>
              <SectionHeader title="💶 Totals" subtitle="Auto-calculated from your line items" />
              <div className="card">
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, marginBottom: 20, background: "rgba(59,130,246,0.07)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 8, padding: "10px 14px" }}>
                  ℹ️ Totals are <strong style={{ color: "#60a5fa" }}>automatically calculated</strong> from your line items. They update live as you add or edit items.
                </div>
                <div className="total-chip" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>Total HT</span>
                  <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15 }}>{totals.total_ht}</span>
                </div>
                <div className="total-chip" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>Total TVA ({totals.tva_rate})</span>
                  <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15 }}>{totals.total_tva}</span>
                </div>
                <div className="total-chip" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>TVA Amount</span>
                  <span style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 15 }}>{totals.tva_amount}</span>
                </div>
                <div className="total-chip" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)" }}>
                  <span style={{ color: "#93c5fd", fontWeight: 700 }}>Total TTC</span>
                  <span style={{ color: "#60a5fa", fontWeight: 700, fontSize: 16 }}>{totals.total_ttc}</span>
                </div>
                <div className="total-chip" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)" }}>
                  <span style={{ color: "#6ee7b7", fontWeight: 700, fontSize: 15 }}>MONTANT TOTAL</span>
                  <span style={{ color: "#34d399", fontWeight: 800, fontSize: 18 }}>{totals.montant_total}</span>
                </div>
              </div>
            </div>
          )}

          {/* ── FOOTER ── */}
          {activeSection === "footer" && (
            <div>
              <SectionHeader title="📝 Footer & Legal" />
              <div className="card">
                <Field label="Terms & Conditions (one line per row)" style={{ marginBottom: 16 }}>
                  <textarea rows={7} value={footerTerms} onChange={(e) => setFooterTerms(e.target.value)} />
                </Field>
                <Field label="Legal Footer (one line per row)">
                  <textarea rows={4} value={footerLegal} onChange={(e) => setFooterLegal(e.target.value)} />
                </Field>
              </div>
            </div>
          )}

          {/* Bottom generate button */}
          <div style={{ marginTop: 32, display: "flex", justifyContent: "flex-end", gap: 12 }}>
            <button className="btn btn-primary" onClick={handleGenerate} disabled={loading} style={{ padding: "13px 40px", fontSize: 15 }}>
              {loading ? "⏳ Generating…" : "⬇️ Generate & Download PDF"}
            </button>
          </div>

        </main>
      </div>
    </div>
  );
}

// ─── Sub-components ────────────────────────────────────────────────────────────
function SectionHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
      <div>
        <h2 style={{ color: "#f1f5f9", fontWeight: 700, fontSize: 22, letterSpacing: "-0.5px", margin: 0 }}>{title}</h2>
        {subtitle && <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, margin: "4px 0 0 0" }}>{subtitle}</p>}
      </div>
      {children && <div>{children}</div>}
    </div>
  );
}

function Field({ label, children, style }: { label: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={style}>
      <label>{label}</label>
      {children}
    </div>
  );
}

function LogoUpload({ label, value, onChange, onClear, fallbackNote }: { label: string; value: string; onChange: (f: File) => void; onClear: () => void; fallbackNote: string }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(255,255,255,0.2)", borderRadius: 8, padding: 16 }}>
      <label>{label}</label>
      {value ? (
        <div style={{ marginTop: 10 }}>
          <img src={value} alt="Logo preview" style={{ height: 60, objectFit: "contain", marginBottom: 10, display: "block", background: "#fff", padding: 4, borderRadius: 4 }} />
          <button className="btn btn-ghost" onClick={onClear} style={{ fontSize: 11, padding: "4px 10px" }}>Clear & Use Default</button>
        </div>
      ) : (
        <div style={{ marginTop: 10 }}>
          <input type="file" accept="image/png, image/jpeg" onChange={(e) => { if (e.target.files?.[0]) onChange(e.target.files[0]); }} style={{ fontSize: 12, border: "none", padding: 0, background: "transparent" }} />
          <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, marginTop: 8 }}>{fallbackNote}</div>
        </div>
      )}
    </div>
  );
}
