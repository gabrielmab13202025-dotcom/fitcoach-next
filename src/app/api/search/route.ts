import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query") ?? "";
  const page = searchParams.get("page") ?? "1";

  const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&countries=Brazil&lc=pt&sort_by=unique_scans_n&page_size=24&page=${page}&json=1&fields=code,product_name,brands,categories_tags,ingredients_text,nutriments`;

  try {
    const response = await fetch(url, {
      headers: { 
        "User-Agent": "Fitcoach/2.0 (Brazil) https://fitcoach-gabriel.vercel.app" 
      }
    });

    if (!response.ok) {
      return NextResponse.json({ error: "OFF_ERROR", status: response.status }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: "SERVER_ERROR", message: error.message }, { status: 500 });
  }
}
