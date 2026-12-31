import { SITE, SITE_URL } from "@/lib/config";
import { SHOPPING_PRODUCTS } from "@/data/products";

export const dynamic = "force-static";

export async function GET() {
  return new Response(
    JSON.stringify(
      {
        brand: SITE.name,
        source: "Derived directly from AssignmentsPlus calculateQuote()",
        count: SHOPPING_PRODUCTS.length,
        feeds: {
          googleShoppingAU: `${SITE_URL}/google-shopping.xml`,
          googleShoppingUK: `${SITE_URL}/google-shopping-uk.xml`,
        },
        products: SHOPPING_PRODUCTS.map((p) => ({
          ...p,
          url: `${SITE_URL}/shop/${p.slug}/`,
          imageUrl: `${SITE_URL}${p.image}`,
        })),
      },
      null,
      2
    ),
    {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    }
  );
}
