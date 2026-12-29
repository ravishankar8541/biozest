import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import cloudinary from "@/lib/cloudinary";

// Gives the browser a signature so it can upload straight to Cloudinary (no size limit from this server).
export async function POST() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const timestamp = Math.round(Date.now() / 1000);
  const folder = "biozest";
  const signature = cloudinary.utils.api_sign_request({ timestamp, folder }, process.env.CLOUDINARY_API_SECRET!);
  return NextResponse.json({
    timestamp, folder, signature,
    apiKey: process.env.CLOUDINARY_API_KEY,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  });
}
