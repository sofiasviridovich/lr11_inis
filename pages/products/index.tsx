import type { GetServerSideProps } from "next";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { getProducts, type Product } from "@/lib/products";

type CatalogPageProps = {
  products: Product[];
  renderedAt: string;
  renderedAtLabel: string;
};

export default function CatalogPage({
  products,
  renderedAt,
  renderedAtLabel,
}: CatalogPageProps) {
  return (
    <Layout
      title="Каталог — DigitalStore"
      description="Актуальные цены и наличие цифровых товаров."
    >
      <div className="container py-4 py-md-5">
        <div className="row mb-4">
          <div className="col-12">
            <h1 className="h3 fw-bold mb-1">Каталог цифровых товаров</h1>
            <p className="text-body-secondary mb-3">Онлайн-курсы по дизайну и вёрстке</p>
            <p className="render-note mb-0">
              Страница сформирована на сервере: <time dateTime={renderedAt}>{renderedAtLabel}</time>
            </p>
          </div>
        </div>

        <div className="row g-4">
          {products.map((product) => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps<CatalogPageProps> = async () => {
  const now = new Date();

  return {
    props: {
      products: getProducts(),
      renderedAt: now.toISOString(),
      renderedAtLabel: now.toLocaleString("ru-RU", { timeZone: "Europe/Minsk" }),
    },
  };
};