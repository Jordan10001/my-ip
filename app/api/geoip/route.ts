import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "";

  try {
    const targetUrl = `http://ip-api.com/json/${query}`;
    const response = await fetch(targetUrl);
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("GeoIP API Proxy failed:", error);
    return NextResponse.json(
      { status: "fail", message: error.message || "Failed to fetch geolocation data" },
      { status: 500 }
    );
  }
}
