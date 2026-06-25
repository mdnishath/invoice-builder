import path from "path";
import fs from "fs";
import { InvoiceData, generateInvoiceHtml } from "./invoiceTemplate";

export async function generateInvoicePdf(
  data: InvoiceData,
  customLogoRge?: string,   // base64 data URI from UI upload
  customLogoCentrale?: string  // base64 data URI from UI upload
): Promise<Buffer> {
  // Use uploaded logos if provided, otherwise fall back to files on disk
  const publicDir = path.join(process.cwd(), "public");

  function toDataUri(filename: string, mime = "image/png"): string {
    const filePath = path.join(publicDir, filename);
    if (fs.existsSync(filePath)) {
      const b64 = fs.readFileSync(filePath).toString("base64");
      return `data:${mime};base64,${b64}`;
    }
    return "";
  }

  const logoRgeUri = customLogoRge || toDataUri("logo1.png");
  const logoCentraleUri = customLogoCentrale || toDataUri("logo2.png");

  const html = generateInvoiceHtml(data, logoRgeUri, logoCentraleUri);

  const puppeteer = await import("puppeteer");

  const browser = await puppeteer.default.launch({
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
    ],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    await page.addStyleTag({
      content: `* { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }`,
    });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "0mm", bottom: "0mm", left: "0mm", right: "0mm" },
      preferCSSPageSize: true,
    });

    return Buffer.from(pdfBuffer);
  } finally {
    await browser.close();
  }
}
