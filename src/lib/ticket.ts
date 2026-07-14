import QRCode from "qrcode";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { siteConfig } from "@/lib/content";

const BRAND = rgb(0.753, 0, 0); // #C00000
const INK = rgb(0.11, 0.106, 0.098); // #1C1B19
const MUTED = rgb(0.42, 0.408, 0.384); // #6B6862
const BORDER = rgb(0.902, 0.886, 0.858); // #E6E2DB
const WHITE = rgb(1, 1, 1);

/**
 * Generate a PDF entry ticket (Buffer) with a QR code for a visitor.
 * Uses pdf-lib (bundler-friendly, no external font files needed).
 */
export async function generateVisitorTicketPDF(opts: {
  fullName: string;
  email: string;
  ticketCode: string;
  country: string;
  company?: string | null;
  jobTitle?: string | null;
}): Promise<Buffer> {
  const { fullName, email, ticketCode, company, jobTitle } = opts;

  // QR payload
  const qrPayload = JSON.stringify({
    event: "Food Arabia Exhibition 2026",
    ticket: ticketCode,
    name: fullName,
    email,
  });
  const qrPngBuffer = await QRCode.toBuffer(qrPayload, {
    margin: 1,
    width: 360,
    color: { dark: "#1C1B19", light: "#FFFFFF" },
    errorCorrectionLevel: "M",
  });

  // Build PDF
  const doc = await PDFDocument.create();
  doc.setTitle(`Food Arabia Ticket — ${ticketCode}`);
  doc.setAuthor(siteConfig.organizer);
  doc.setSubject("Visitor Entry Ticket");

  const page = doc.addPage([595, 320]);
  const { width, height } = page.getSize();
  const helv = await doc.embedFont(StandardFonts.Helvetica);
  const helvBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const qrImg = await doc.embedPng(qrPngBuffer);

  // Background — white
  page.drawRectangle({ x: 0, y: 0, width, height, color: WHITE });

  // Left brand panel (red)
  const panelW = 195;
  page.drawRectangle({ x: 0, y: 0, width: panelW, height, color: BRAND });

  // Brand text on panel
  page.drawText("FOOD", { x: 24, y: height - 70, size: 22, font: helvBold, color: WHITE });
  page.drawText("ARABIA", { x: 24, y: height - 92, size: 22, font: helv, color: WHITE });
  page.drawText("EXHIBITION 2026", { x: 24, y: height - 122, size: 8, font: helvBold, color: WHITE });
  page.drawLine({ start: { x: 24, y: height - 140 }, end: { x: 80, y: height - 140 }, thickness: 1, color: WHITE, opacity: 1 });
  page.drawText("VISITOR ENTRY TICKET", { x: 24, y: height - 158, size: 8, font: helv, color: WHITE });

  // Right side — details
  const x = 230;
  const drawLabel = (text: string, y: number) =>
    page.drawText(text.toUpperCase(), { x, y, size: 7.5, font: helvBold, color: MUTED });
  const drawValue = (text: string, y: number, size = 12, font = helv) =>
    page.drawText(text, { x, y: y - 14, size, font, color: INK, maxWidth: 280 });

  drawLabel("Ticket code", height - 50);
  page.drawText(ticketCode, { x, y: height - 68, size: 16, font: helvBold, color: INK });

  drawLabel("Name", height - 100);
  drawValue(fullName, height - 100, 13);

  let yCursor = height - 135;
  if (company) {
    drawLabel("Company", yCursor);
    drawValue(company, yCursor, 12);
    yCursor -= 35;
  }
  if (jobTitle) {
    drawLabel("Role", yCursor);
    drawValue(jobTitle, yCursor, 12);
    yCursor -= 35;
  }

  drawLabel("Email", yCursor);
  page.drawText(email, { x, y: yCursor - 14, size: 10, font: helv, color: INK, maxWidth: 230 });

  // Event facts
  drawLabel("Event", height - 245);
  page.drawText(siteConfig.eventDate, { x, y: height - 263, size: 11, font: helvBold, color: INK });
  page.drawText(siteConfig.venue, { x, y: height - 278, size: 9, font: helv, color: MUTED, maxWidth: 230 });

  // QR code — bottom right
  const qrSize = 100;
  page.drawRectangle({ x: 470 - 4, y: 180 - 4, width: qrSize + 8, height: qrSize + 8, color: WHITE });
  page.drawImage(qrImg, { x: 470, y: 180, width: qrSize, height: qrSize });
  page.drawText("SCAN AT ENTRY", { x: 470, y: 165, size: 7, font: helvBold, color: MUTED });

  // Footer rule
  page.drawLine({ start: { x: 0, y: 22 }, end: { x: width, y: 22 }, thickness: 1, color: BORDER, opacity: 1 });
  page.drawText(
    `${siteConfig.organizer}  ·  ${siteConfig.email}  ·  Trade & Industry Professionals only. This ticket is non-transferable.`,
    { x: 24, y: 10, size: 6.5, font: helv, color: MUTED, maxWidth: 547 }
  );

  const bytes = await doc.save();
  return Buffer.from(bytes);
}
