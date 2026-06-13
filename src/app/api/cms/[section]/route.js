import { NextResponse } from "next/server";
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");

const VALID_SECTIONS = [
  "dev-projects",
  "web3-projects",
  "writer-articles",
  "activist-campaigns",
  "founder-ventures",
  "photographer-albums",
  "builder-projects",
  "communities",
  "posters",
  "speaking-events",
];

function checkAuth(req) {
  const password = req.headers.get("x-admin-password");
  return password === process.env.ADMIN_PASSWORD || password === "admin123";
}

export async function GET(req, { params }) {
  const { section } = params;
  
  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json({ error: "Invalid section" }, { status: 400 });
  }

  try {
    const filePath = join(DATA_DIR, `${section}.json`);
    const data = JSON.parse(readFileSync(filePath, "utf8"));
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to read data" }, { status: 500 });
  }
}

export async function POST(req, { params }) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { section } = params;
  
  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json({ error: "Invalid section" }, { status: 400 });
  }

  try {
    const body = await req.json();
    const filePath = join(DATA_DIR, `${section}.json`);
    const data = JSON.parse(readFileSync(filePath, "utf8"));
    
    const newItem = { ...body, id: Date.now() };
    data.push(newItem);
    
    writeFileSync(filePath, JSON.stringify(data, null, 2));
    return NextResponse.json(newItem);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create item" }, { status: 500 });
  }
}
