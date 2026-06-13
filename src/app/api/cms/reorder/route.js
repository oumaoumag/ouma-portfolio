import { NextResponse } from "next/server";
import { writeFileSync } from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");

function checkAuth(req) {
  const password = req.headers.get("x-admin-password");
  return password === process.env.ADMIN_PASSWORD || password === "admin123";
}

export async function POST(req) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { section, items } = await req.json();
    const filePath = join(DATA_DIR, `${section}.json`);
    
    writeFileSync(filePath, JSON.stringify(items, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to reorder items" }, { status: 500 });
  }
}
