import { NextResponse } from "next/server";
import { extractText } from "unpdf";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "No PDF file was uploaded." },
        { status: 400 }
      );
    }

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      return NextResponse.json(
        { error: "Please upload a valid .pdf file, or paste your syllabus text directly." },
        { status: 400 }
      );
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "PDF file exceeds the 10 MB limit. Please paste the syllabus text instead." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const { totalPages, text } = await extractText(new Uint8Array(arrayBuffer), {
      mergePages: true,
    });

    const cleanedText = (text ?? "")
      .replace(/\u0000/g, "")
      .trim();

    if (!cleanedText || cleanedText.length < 20) {
      return NextResponse.json(
        {
          error:
            "Could not extract selectable text from this PDF (it may be scanned or image-based). Please paste the syllabus text in the editor below.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      fileName: file.name,
      pageCount: totalPages,
      text: cleanedText,
    });
  } catch (err) {
    console.error("PDF parse error:", err);
    return NextResponse.json(
      {
        error:
          "Failed to parse the PDF file. Please verify the file is not encrypted or paste the syllabus text directly.",
      },
      { status: 500 }
    );
  }
}
