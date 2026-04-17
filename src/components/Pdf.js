import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import workerSrc from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;

export const convertPDFToText = async (file) => {
  if (!file) return "";

  try {
    const pdf = await pdfjsLib.getDocument(URL.createObjectURL(file)).promise;

    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      text += content.items
        .map(item => item.str)
        .filter(Boolean)
        .join(" ") + "\n";
    }

    return text.trim();

  } catch (err) {
    console.error("PDF error:", err);
    return "";
  }
};