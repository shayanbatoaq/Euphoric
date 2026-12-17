import { afterEach, expect, it, vi } from "vitest";
import { getRelatedStorefrontProducts, getStorefrontProductBySlug, getStorefrontProducts } from "./products";
import { products } from "../data/products";

vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: async () => undefined }));
vi.mock("./supabase/config", () => ({
  isSupabaseConfigured: true,
  requirePublicSupabaseConfig: () => ({ url: "https://catalog.invalid", key: "public-test-key" }),
}));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("does not retry a failed public detail or block it on recommendations", async () => {
  const fetchMock = vi.fn(async () => new Response("Unavailable", { status: 520 }));
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
  const product = await getStorefrontProductBySlug(products[0].id);
  expect(product).toBe(products[0]);
  expect(await getRelatedStorefrontProducts(product!)).toEqual([]);
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("respects an empty active result even if the slug is in the bundled catalog", async () => {
  vi.stubGlobal("fetch", async () => Response.json([]));
  expect(await getStorefrontProductBySlug(products[0].id)).toBeUndefined();
});

it("uses fresh public prices without passing a customer session to the catalog", async () => {
  let price = 2000;
  vi.stubGlobal("fetch", async (input: string, init: RequestInit) => {
    expect(new URL(input).searchParams.get("is_active")).toBe("eq.true");
    expect(init.cache).toBe("no-store");
    const headers = new Headers(init.headers);
    expect(headers.has("cookie")).toBe(false);
    expect(headers.get("authorization")).toBe("Bearer public-test-key");
    return Response.json([{ slug: "sample", name: "Sample", brand: "Test", category: "men", price, size_ml: 50 }]);
  });
  expect((await getStorefrontProducts())[0].price).toBe(price);
  price = 2250;
  expect((await getStorefrontProducts())[0].price).toBe(price);
});
