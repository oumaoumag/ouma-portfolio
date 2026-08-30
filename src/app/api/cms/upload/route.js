import { NextResponse } from "next/server";
import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";

function checkAuth(req) {
  const password = req.headers.get("x-admin-password");
  return password === process.env.ADMIN_PASSWORD;
}

export async function POST(req) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const files = formData.getAll("file");
    const section = formData.get("section");

    if (!section) {
      return NextResponse.json({ error: "Missing section" }, { status: 400 });
    }

    const uploadedPaths = [];

    for (const file of files) {
      if (!file || file.size === 0) continue;

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "")}`;
      const dir = join(process.cwd(), "public", "images", section);
      mkdirSync(dir, { recursive: true });
      const filePath = join(dir, filename);
      writeFileSync(filePath, buffer);
      uploadedPaths.push(`/images/${section}/${filename}`);
    }

    return NextResponse.json({ paths: uploadedPaths });
  } catch (error) {
    return NextResponse.json({ error: "Failed to upload files" }, { status: 500 });
  }
}
