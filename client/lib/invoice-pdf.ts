import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import type { Business } from "@/app/types/business.types";
import type { Sale } from "@/app/types/sale.types";

const formatPdfMoney = (amount: string | number) => {
  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount));
  return `Rs. ${formatted}`;
};

const formatPrintMoney = (amount: string | number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount));
};

const formatInvoiceDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const getBusinessMetaLines = (business?: Business | null) => {
  if (!business) return ["Retail & Inventory Management"];

  const lines: string[] = [];
  if (business.address) lines.push(business.address);

  const contactParts: string[] = [];
  if (business.phone) contactParts.push(`Phone: ${business.phone}`);
  if (business.email) contactParts.push(`Email: ${business.email}`);
  if (contactParts.length > 0) lines.push(contactParts.join(" | "));

  if (business.gstNumber) lines.push(`GSTIN: ${business.gstNumber}`);
  return lines;
};

export function buildInvoicePdf(sale: Sale, business?: Business | null) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  const businessName = business?.businessName || "CompleteLedger";
  const footerNote = business?.invoiceFooter || "Thank you for your business!";

  // Top teal accent strip
  doc.setFillColor(13, 148, 136); // #0d9488
  doc.rect(0, 0, pageWidth, 4, "F");

  // Business Header (Left)
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(businessName, margin, 18);

  const metaLines = getBusinessMetaLines(business);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);

  let leftY = 23.5;
  for (const line of metaLines) {
    const wrapped = doc.splitTextToSize(line, contentWidth * 0.58) as string[];
    doc.text(wrapped, margin, leftY);
    leftY += wrapped.length * 4.5;
  }

  // Invoice Title & Meta (Right)
  doc.setTextColor(13, 148, 136);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("INVOICE", pageWidth - margin, 18, { align: "right" });

  doc.setTextColor(51, 65, 85);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`Invoice No: ${sale.invoiceNumber}`, pageWidth - margin, 24, {
    align: "right",
  });
  doc.text(`Date: ${formatInvoiceDate(sale.saleDate)}`, pageWidth - margin, 29, {
    align: "right",
  });

  const dividerY = Math.max(leftY + 2, 36);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(margin, dividerY, pageWidth - margin, dividerY);

  // Bill To & Payment Box
  const infoBoxY = dividerY + 5;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, infoBoxY, contentWidth, 24, 2, 2, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text("BILLED TO", margin + 4, infoBoxY + 6.5);
  doc.text("PAYMENT DETAILS", pageWidth / 2 + 6, infoBoxY + 6.5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(sale.customerName, margin + 4, infoBoxY + 13);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    sale.customerPhone ? `Phone: ${sale.customerPhone}` : "Walk-in / Direct Sale",
    margin + 4,
    infoBoxY + 19,
  );

  doc.text(`Method: ${sale.paymentMode}`, pageWidth / 2 + 6, infoBoxY + 13);
  const totalUnits = sale.items.reduce((sum, i) => sum + i.quantity, 0);
  doc.text(
    `Items: ${sale.items.length} (${totalUnits} units) · Status: Paid`,
    pageWidth / 2 + 6,
    infoBoxY + 19,
  );

  // Line Items Table
  const tableStartY = infoBoxY + 30;
  let tableFinalY = tableStartY + 10;

  autoTable(doc, {
    startY: tableStartY,
    margin: { left: margin, right: margin },
    head: [["#", "Item Description", "Qty", "Unit Price", "Amount"]],
    body: sale.items.map((item, idx) => [
      String(idx + 1),
      item.productName,
      `${item.quantity} ${item.unit}`,
      formatPdfMoney(item.unitPrice),
      formatPdfMoney(item.lineTotal),
    ]),
    theme: "grid",
    styles: {
      font: "helvetica",
      fontSize: 9.5,
      cellPadding: 3.5,
      textColor: [30, 41, 59],
      lineColor: [226, 232, 240],
      lineWidth: 0.25,
    },
    headStyles: {
      fillColor: [13, 148, 136],
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 9.5,
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
    columnStyles: {
      0: { halign: "center", cellWidth: 12 },
      1: { halign: "left" },
      2: { halign: "right", cellWidth: 26 },
      3: { halign: "right", cellWidth: 34 },
      4: { halign: "right", cellWidth: 36, fontStyle: "bold" },
    },
    didDrawPage: (data) => {
      if (data.cursor) {
        tableFinalY = data.cursor.y;
      }
    },
  });

  const summaryStartY =
    ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable
      ?.finalY ?? tableFinalY) + 8;

  let y = summaryStartY;
  if (y + 42 > pageHeight - 20) {
    doc.addPage();
    y = 20;
  }

  // Totals Summary Box
  const boxWidth = 82;
  const boxX = pageWidth - margin - boxWidth;
  const hasDiscount = Number(sale.discount) > 0;
  const boxHeight = hasDiscount ? 34 : 26;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(boxX, y, boxWidth, boxHeight, 2, 2, "FD");

  let rowY = y + 7;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(100, 116, 139);
  doc.text("Subtotal", boxX + 4, rowY);
  doc.setTextColor(15, 23, 42);
  doc.text(formatPdfMoney(sale.subtotal), boxX + boxWidth - 4, rowY, {
    align: "right",
  });

  if (hasDiscount) {
    rowY += 7;
    doc.setTextColor(100, 116, 139);
    doc.text("Discount", boxX + 4, rowY);
    doc.setTextColor(225, 29, 72);
    doc.text(`- ${formatPdfMoney(sale.discount)}`, boxX + boxWidth - 4, rowY, {
      align: "right",
    });
  }

  rowY += 4;
  doc.setDrawColor(203, 213, 225);
  doc.line(boxX + 4, rowY, boxX + boxWidth - 4, rowY);

  rowY += 7;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(13, 148, 136);
  doc.text("Grand Total", boxX + 4, rowY);
  doc.text(formatPdfMoney(sale.totalAmount), boxX + boxWidth - 4, rowY, {
    align: "right",
  });

  if (sale.notes) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text("Notes:", margin, y + 6);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    const noteLines = doc.splitTextToSize(
      sale.notes,
      contentWidth - boxWidth - 10,
    ) as string[];
    doc.text(noteLines, margin, y + 12);
  }

  // Footer
  const footerY = pageHeight - 14;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, footerY - 6, pageWidth - margin, footerY - 6);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  const footerLines = doc.splitTextToSize(footerNote, contentWidth) as string[];
  doc.text(footerLines[0] ?? "Thank you for your business!", pageWidth / 2, footerY, {
    align: "center",
  });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text("Powered by CompleteLedger", pageWidth / 2, footerY + 4.5, {
    align: "center",
  });

  return doc;
}

export function downloadInvoicePdf(sale: Sale, business?: Business | null) {
  const doc = buildInvoicePdf(sale, business);
  doc.save(`${sale.invoiceNumber}.pdf`);
}

export async function shareInvoicePdf(
  sale: Sale,
  business?: Business | null,
): Promise<"shared" | "downloaded" | "cancelled"> {
  const doc = buildInvoicePdf(sale, business);
  const blob = doc.output("blob");
  const fileName = `${sale.invoiceNumber}.pdf`;
  const file = new File([blob], fileName, { type: "application/pdf" });
  const businessName = business?.businessName || "CompleteLedger";

  if (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    navigator.canShare?.({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: `Invoice ${sale.invoiceNumber}`,
        text: `Invoice ${sale.invoiceNumber} from ${businessName} - Total ${formatPrintMoney(sale.totalAmount)}`,
        files: [file],
      });
      return "shared";
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return "cancelled";
      }
    }
  }

  doc.save(fileName);
  return "downloaded";
}

export function printInvoice(sale: Sale, business?: Business | null) {
  const totalUnits = sale.items.reduce((sum, i) => sum + i.quantity, 0);
  const hasDiscount = Number(sale.discount) > 0;
  const businessName = business?.businessName || "CompleteLedger";
  const footerNote = business?.invoiceFooter || "Thank you for your business!";
  const metaLinesHtml = getBusinessMetaLines(business)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join("");

  const rowsHtml = sale.items
    .map(
      (item, index) => `
      <tr>
        <td style="text-align:center;">${index + 1}</td>
        <td>${escapeHtml(item.productName)}</td>
        <td style="text-align:right;">${item.quantity} ${escapeHtml(item.unit)}</td>
        <td style="text-align:right;">${formatPrintMoney(item.unitPrice)}</td>
        <td style="text-align:right;font-weight:600;">${formatPrintMoney(item.lineTotal)}</td>
      </tr>
    `,
    )
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(sale.invoiceNumber)}</title>
        <style>
          @page { size: A4; margin: 16mm; }
          * { box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #0f172a;
            margin: 0;
            padding: 0;
            line-height: 1.5;
          }
          .accent-bar { height: 4px; background: #0d9488; margin-bottom: 20px; border-radius: 2px; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; border-bottom: 1px solid #e2e8f0; padding-bottom: 16px; }
          .brand h1 { margin: 0; font-size: 22px; color: #0f172a; }
          .brand p { margin: 2px 0 0; font-size: 12px; color: #64748b; }
          .meta { text-align: right; white-space: nowrap; }
          .meta h2 { margin: 0; font-size: 20px; color: #0d9488; letter-spacing: 0.5px; }
          .meta p { margin: 2px 0 0; font-size: 12px; color: #334155; }
          .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 14px 16px;
            margin: 20px 0;
          }
          .info-label { font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
          .info-name { font-size: 15px; font-weight: 700; color: #0f172a; }
          .info-sub { font-size: 12px; color: #475569; margin-top: 2px; }
          table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; }
          th { background: #0d9488; color: #ffffff; text-align: left; padding: 10px 12px; font-weight: 600; }
          td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; }
          tr:nth-child(even) td { background: #f8fafc; }
          .summary-wrap { display: flex; justify-content: space-between; align-items: flex-start; margin-top: 20px; gap: 24px; }
          .notes { flex: 1; font-size: 12px; color: #475569; }
          .summary-box {
            width: 260px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 12px 16px;
            font-size: 13px;
          }
          .summary-row { display: flex; justify-content: space-between; margin-bottom: 6px; }
          .summary-total {
            display: flex;
            justify-content: space-between;
            border-top: 1px solid #cbd5e1;
            padding-top: 8px;
            margin-top: 8px;
            font-size: 16px;
            font-weight: 700;
            color: #0d9488;
          }
          .footer {
            margin-top: 40px;
            border-top: 1px solid #e2e8f0;
            padding-top: 14px;
            text-align: center;
          }
          .footer strong { font-size: 13px; display: block; }
          .footer span { font-size: 11px; color: #94a3b8; }
        </style>
      </head>
      <body>
        <div class="accent-bar"></div>
        <div class="header">
          <div class="brand">
            <h1>${escapeHtml(businessName)}</h1>
            ${metaLinesHtml}
          </div>
          <div class="meta">
            <h2>INVOICE</h2>
            <p><strong>Invoice No:</strong> ${escapeHtml(sale.invoiceNumber)}</p>
            <p><strong>Date:</strong> ${escapeHtml(formatInvoiceDate(sale.saleDate))}</p>
          </div>
        </div>

        <div class="info-grid">
          <div>
            <div class="info-label">Billed To</div>
            <div class="info-name">${escapeHtml(sale.customerName)}</div>
            <div class="info-sub">${sale.customerPhone ? `Phone: ${escapeHtml(sale.customerPhone)}` : "Walk-in / Direct Sale"}</div>
          </div>
          <div>
            <div class="info-label">Payment Details</div>
            <div class="info-sub"><strong>Method:</strong> ${escapeHtml(sale.paymentMode)}</div>
            <div class="info-sub"><strong>Items:</strong> ${sale.items.length} (${totalUnits} units) · <strong>Status:</strong> Paid</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="text-align:center;width:44px;">#</th>
              <th>Item Description</th>
              <th style="text-align:right;width:100px;">Qty</th>
              <th style="text-align:right;width:120px;">Unit Price</th>
              <th style="text-align:right;width:130px;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>

        <div class="summary-wrap">
          <div class="notes">
            ${sale.notes ? `<strong>Notes:</strong><br/>${escapeHtml(sale.notes)}` : ""}
          </div>
          <div class="summary-box">
            <div class="summary-row">
              <span>Subtotal</span>
              <span>${formatPrintMoney(sale.subtotal)}</span>
            </div>
            ${
              hasDiscount
                ? `<div class="summary-row">
                    <span>Discount</span>
                    <span style="color:#e11d48;">−${formatPrintMoney(sale.discount)}</span>
                  </div>`
                : ""
            }
            <div class="summary-total">
              <span>Grand Total</span>
              <span>${formatPrintMoney(sale.totalAmount)}</span>
            </div>
          </div>
        </div>

        <div class="footer">
          <strong>${escapeHtml(footerNote)}</strong>
          <span>Powered by CompleteLedger</span>
        </div>
      </body>
    </html>
  `;

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);

  const iframeDoc = iframe.contentWindow?.document;
  if (!iframeDoc || !iframe.contentWindow) {
    document.body.removeChild(iframe);
    return;
  }

  iframeDoc.open();
  iframeDoc.write(html);
  iframeDoc.close();

  const cleanup = () => {
    setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    }, 500);
  };

  iframe.contentWindow.focus();
  iframe.contentWindow.onafterprint = cleanup;
  iframe.contentWindow.print();
}
