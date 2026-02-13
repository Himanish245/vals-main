import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// Returns a JSON list of all image paths inside public/photos
export async function GET() {
  try {
    const photosDir = path.join(process.cwd(), "public", "photos");
    const files = await fs.promises.readdir(photosDir);
    // filter for common image extensions
    const images = files.filter((f) => /\.(jpe?g|png|gif|webp|avif)$/i.test(f));
    const urls = images.map((f) => `/photos/${f}`);
    return NextResponse.json(urls);
  } catch (err) {
    console.error("failed to read photos folder", err);
    return NextResponse.json([], { status: 500 });
  }
}
