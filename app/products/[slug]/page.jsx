import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <>
      <h1>{product.name}</h1>
      <p>{product.tagline}</p>
      <p>{product.detail}</p>
      <p><strong>₹{product.price.toLocaleString("en-IN")}</strong></p>
    </>
  );
}
