import { NextResponse } from "next/server";
import { runFullAnalysis } from "@/lib/skillGapEngine";
import { RoadmapConfig, TargetTrack } from "@/lib/types";

interface AnalyzeRequestBody {
  syllabus_text?: string;
  target_role?: string;
  target_track_id?: string;
  source_name?: string;
  custom_track?: TargetTrack | null;
  roadmap_config?: Partial<RoadmapConfig>;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as AnalyzeRequestBody;
    const syllabusText =
      typeof body.syllabus_text === "string" ? body.syllabus_text.trim() : "";

    if (!syllabusText || syllabusText.length < 10) {
      return NextResponse.json(
        {
          error:
            "Please provide syllabus text or load a sample syllabus before running analysis.",
        },
        { status: 400 }
      );
    }

    const result = runFullAnalysis({
      syllabusText,
      sourceName: body.source_name || "Pasted Syllabus",
      targetTrackId: body.target_track_id || body.target_role || "ml-engineer",
      customTrack: body.custom_track ?? null,
      roadmapConfig: body.roadmap_config,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("Analysis error:", err);
    return NextResponse.json(
      { error: "Unable to complete syllabus analysis. Please try again." },
      { status: 500 }
    );
  }
}
