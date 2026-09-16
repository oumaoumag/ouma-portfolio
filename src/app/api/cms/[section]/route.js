import { NextResponse } from "next/server";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");

const VALID_SECTIONS = [
  "site",
  "homepage",
  "about",
  "speaking-events",
  "navigation",
  "contact",
  "projects",
  "articles",
  "skills",
  "articles",
  "activist-campaigns",
  "web3-projects",
"communities",
"founder-ventures",
"photographer-albums",
"posters",
"site",
"writer-articles",
"dev-projects",
];

function checkAuth(req) {
  const password = req.headers.get("x-admin-password");
  return password === process.env.ADMIN_PASSWORD;
}

const SINGLETONS = ["site", "homepage", "about", "navigation", "contact"];

export async function GET(req, { params }) {
  const { section } = await params;

  
  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json({ error: "Invalid section" }, { status: 400 });
  }

    const filePath = join(DATA_DIR, `${section}.json`);

  if (!existsSync(filePath)) {
    return NextResponse.json({ error: "Data not found" }, { status: 404 });
  }

  try {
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

  const { section } = await params;

  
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

export async function PUT(req, { params }) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { section } = await params;

  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json({ error: "Invalid section" }, { status: 400 });
  }

  try {
    const body = await req.json();
    const filePath = join(DATA_DIR, `${section}.json`);

    if (SINGLETONS.includes(section)) {
      // Singleton — overwrite the whole document
      writeFileSync(filePath, JSON.stringify(body, null, 2));
      return NextResponse.json(body);
    }

    // Collection — update item by id
    const data = JSON.parse(readFileSync(filePath, "utf8"));
    const { id } = body;
    const index = data.findIndex((item) => item.id === parseInt(id));
    if (index === -1) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
    data[index] = { ...body, id: parseInt(id) };
    writeFileSync(filePath, JSON.stringify(data, null, 2));
    return NextResponse.json(data[index]);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { section, id } = await params;


  try {
    const filePath = join(DATA_DIR, `${section}.json`);
    const data = JSON.parse(readFileSync(filePath, "utf8"));
    
    const filtered = data.filter(item => item.id !== parseInt(id));
    
    if (filtered.length === data.length) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
    
    writeFileSync(filePath, JSON.stringify(filtered, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete item" }, { status: 500 });
  }
}
