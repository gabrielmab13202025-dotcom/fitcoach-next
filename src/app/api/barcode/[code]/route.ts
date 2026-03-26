import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;

  if (!code) {
    return NextResponse.json({ error: "MISSING_CODE" }, { status: 400 });
  }

  const url = `https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=product_name,product_name_pt,brands,image_url,image_front_url,nutriscore_grade,allergens_tags,ingredients_text,nutriments,serving_size&lc=pt`;

  try {
    const response = await fetch(url, {
      headers: { 
        "User-Agent": "Fitcoach/2.0 (Brazil) https://fitcoach-gabriel.vercel.app" 
      }
    });

    if (!response.ok) {
      return NextResponse.json({ status: 0, error: "OFF_ERROR" }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: "SERVER_ERROR", message: error.message }, { status: 500 });
  }
}
