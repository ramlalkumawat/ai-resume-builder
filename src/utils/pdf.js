// PDF export converts the visible resume preview into a downloadable document.
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function downloadResumePdf(element, fileName = "resume.pdf") {
  if (!element) {
    throw new Error("Resume preview is not available for download.");
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const image = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = (canvas.height * pageWidth) / canvas.width;

  pdf.addImage(image, "PNG", 0, 0, pageWidth, pageHeight);
  pdf.save(fileName);
}
