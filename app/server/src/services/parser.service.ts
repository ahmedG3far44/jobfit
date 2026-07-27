export async function extractTextFromFile(buffer: Buffer, originalName: string): Promise<string> {
  const ext = originalName.toLowerCase().slice(originalName.lastIndexOf('.'));

  if (ext === '.pdf') {
    return extractFromPdf(buffer);
  }

  if (ext === '.docx' || ext === '.doc') {
    return extractFromDocx(buffer);
  }

  throw new Error(`Unsupported file type: ${ext}`);
}

function cleanExtractedText(text: string): string {
  return text
    .replace(/--\s*\d+\s*of\s*\d+\s*--/gi, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function extractFromPdf(buffer: Buffer): Promise<string> {
  const { PDFParse } = require('pdf-parse');
  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText({});
  return cleanExtractedText(result.text);
}

async function extractFromDocx(buffer: Buffer): Promise<string> {
  const mammoth = require('mammoth');
  const result = await mammoth.extractRawText({ buffer });
  return cleanExtractedText(result.value);
}
