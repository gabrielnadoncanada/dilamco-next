import { NextResponse } from "next/server";
import { submitContactLead } from "@/lib/contact-actions";

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ status: "error" }, { status: 400 });
  }
  const state = await submitContactLead({ status: "idle" }, formData);
  return NextResponse.json(state, { headers: { "Cache-Control": "no-store" } });
}
