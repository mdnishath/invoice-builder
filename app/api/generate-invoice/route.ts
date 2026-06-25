import { NextRequest, NextResponse } from "next/server";
import { generateInvoicePdf } from "@/lib/generateInvoicePdf";
import { InvoiceData } from "@/lib/invoiceTemplate";

const DEFAULT_DATA: InvoiceData = {
  company: {
    name: "LA CENTRALE DE L'ENERGIE",
    address: "13 Rue Chevreul\n94700 MAISONS-ALFORT",
    phone: "N Tél.: 0805 29 06 00",
    email: "contact@lacentraledelenergie.com",
    legal_1:
      "SAS au capital de 50 000,00 €\nRCS 929605491\nTVA FR40929605491\nSIRET 92960549100018\nN° Orias",
  },
  customer: {
    name: "Kenzo lazar",
    address_chantier: "14 Rue de la Course, 33000\nBordeaux",
    email: "nishath.khandakar01@gmail.com",
    phone: "+33 6 48 64 29 12",
  },
  invoice_meta: {
    invoice_number: "FA-175-2026-111",
    date: "23/06/2026",
    commercial: "ALEXANDRE MORVAN",
  },
  items: [
    {
      description:
        "Cablage triphasé\nCâblage de votre installation photovoltaïque pour un compteur triphasé",
      pu_ht: "833,33 €",
      tva: "20.00%",
      qte: 1,
      total_ht: "833,33 €",
    },
    {
      description:
        "CENTRALE PHOTOVOLTAIQUE Francilienne 4KWc\nKit 8 panneaux 500 Wc modules Francilienne Monocristallin\nPuissance totale de l'installation : 4 Kwc",
      pu_ht: "21 583,34 €",
      tva: "20.00%",
      qte: 1,
      total_ht: "21 583,34 €",
    },
  ],
  totals: {
    total_ht: "22 416,67 €",
    total_tva: "4 483,33 €",
    tva_rate: "20%",
    tva_amount: "4 483,33 €",
    total_ttc: "26 900,00 €",
    montant_total: "26 900,00 €",
  },
  footer_terms:
    "Date d'échéance: J+30\nSi vous avez souscrit un financement par le biais de nos services, cette facture est émise titre informatif et n'est pas à régler directement...\nPénalités de retard: Pénalités de retard: trois fois le taux annuel d'intérêt légal...\nMontant des indemnités forfaitaires pour frais de recouvrement: 40 €\nEscompte pour réglement anticipé: Aucun escompte accordé pour paiement anticipé",
  footer_legal:
    "LA CENTRALE DE L'ENERGIE 13 Rue Chevreul 94700 MAISONS-ALFORT\nSAS au capital de 50 000,00 EUR ACS 929605491-SIRET 92960549100018 N de TVA intracommunautaire FR40929605491-\nTel: 0:805 29 06:00 Email: contact@lacentraledelenergie.com\nAssurance de responsabilite décennale souscrite auprès de QBE France-Paris La Défense. Contrat n : 037.0012525-5178753.",
};

export async function POST(request: NextRequest) {
  try {
    let invoiceData: InvoiceData;
    let logoRge: string | undefined;
    let logoCentrale: string | undefined;

    const contentLength = request.headers.get("content-length");
    if (!contentLength || contentLength === "0") {
      invoiceData = DEFAULT_DATA;
    } else {
      const body = await request.json();
      // Extract logos separately, merge rest with default
      logoRge = body.logoRge;
      logoCentrale = body.logoCentrale;
      const { logoRge: _r, logoCentrale: _c, ...invoiceBody } = body;
      invoiceData = { ...DEFAULT_DATA, ...invoiceBody };
    }

    const pdfBuffer = await generateInvoicePdf(invoiceData, logoRge, logoCentrale);

    const fileName = `Facture_${invoiceData.invoice_meta.invoice_number}_${invoiceData.customer.name.replace(/\s+/g, "_")}.pdf`;

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Content-Length": pdfBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json(
      {
        error: "Failed to generate PDF",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// Also support GET with default data for quick testing
export async function GET() {
  try {
    const pdfBuffer = await generateInvoicePdf(DEFAULT_DATA);

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="Facture_${DEFAULT_DATA.invoice_meta.invoice_number}.pdf"`,
        "Content-Length": pdfBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    return NextResponse.json(
      {
        error: "Failed to generate PDF",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
