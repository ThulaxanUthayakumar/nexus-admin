import { NextRequest, NextResponse } from "next/server";
import { MOCK_USERS } from "@/lib/mock-data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const role   = searchParams.get("role");
  const search = searchParams.get("search")?.toLowerCase();

  let users = MOCK_USERS;
  if (role)   users = users.filter((u) => u.role === role);
  if (search) users = users.filter((u) => u.name.toLowerCase().includes(search) || u.email.includes(search));

  return NextResponse.json({ users, total: users.length });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  // In production: insert into DB
  return NextResponse.json({ success: true, user: { ...body, id: Date.now().toString() } });
}
