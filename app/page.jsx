import Link from "next/link";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      <section className="hero">
        <img src="/hero-original.jpg" alt="Mountain ridges at sunrise with a tent on the nearest slope" />
        <h1>Gear that survives the climb</h1>
        <p>Packs, tents and stoves tested on real trails before they reach you.</p>
      </section>
      <section className="cards">
        {products.map((p) => (
          <Link key={p.slug} href={`/products/${p.slug}`} className="card">
            <h2>{p.name}</h2>
            <p>{p.tagline}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
