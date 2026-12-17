import LoadingShop from "./loading";
import { Suspense } from "react";
import { ShopPage } from "../pages/ShopPage";
import { getStorefrontProducts } from "../lib/products";

export const metadata = {
  title: "Shop perfume impressions | Euphoric",
  description:
    "Explore Euphoric perfume impressions for men, women, and unisex fragrance lovers.",
};

export default async function Page() {
  const products = (await getStorefrontProducts()).map(
    ({ id, name, brand, category, price, sizeMl, image }) =>
      ({ id, name, brand, category, price, sizeMl, image }),
  );

  return (
    <Suspense
      fallback={<LoadingShop />}
    >
      <ShopPage products={products} />
    </Suspense>
  );
}
