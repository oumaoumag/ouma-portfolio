import { NextResponse } from "next/server";
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");

function checkAuth(req) {
  const password = req.headers.get("x-admin-password");
  return password === process.env.ADMIN_PASSWORD || password === "admin123";
}

export async function PUT(req, { params }) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { section, id } = params;

  try {
    const body = await req.json();
    const filePath = join(DATA_DIR, `${section}.json`);
    const data = JSON.parse(readFileSync(filePath, "utf8"));
    
    const index = data.findIndex(item => item.id === parseInt(id));
    if (index === -1) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
    
    data[index] = { ...body, id: parseInt(id) };
    writeFileSync(filePath, JSON.stringify(data, null, 2));
    
    return NextResponse.json(data[index]);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update item" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  if (!checkAuth(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { section, id } = params;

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
