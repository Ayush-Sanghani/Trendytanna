import { Hero, Categories, FeaturedProducts } from "@/components/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <FeaturedProducts
        title="New Arrivals"
        subtitle="Check out our latest products"
        columns={4}
      />
      <FeaturedProducts
        title="Best Sellers"
        subtitle="Most popular products this week"
        columns={4}
      />
    </>
  );
}
