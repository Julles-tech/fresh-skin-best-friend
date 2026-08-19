import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  serviceInterest: z.string().min(1),
  message: z.string().min(10),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  // TODO: wire up real delivery once credentials exist — e.g. Resend
  // (RESEND_API_KEY, see .env.example) or forward straight to
  // herbanskinbar@gmail.com. Logged here so local/dev submissions are visible.
  console.log("[contact] new inquiry:", parsed.data);

  return NextResponse.json({ ok: true });
}
