import Link from "next/link";
import Layout from "@/components/Layout";

export default function HomePage() {
  return (
    <Layout
      title="DigitalStore — интернет-магазин цифровых товаров"
      description="Интернет-магазин онлайн-курсов по дизайну и вёрстке."
    >
      <section className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <p className="text-uppercase text-body-secondary mb-2">Цифровые товары</p>
            <h1 className="display-5 fw-bold mb-3">Курсы по дизайну и вёрстке</h1>
            <p className="lead text-body-secondary mb-4">
              Каталог с актуальными ценами и наличием открывается на сервере при каждом
              запросе. Страница каждого курса собирается заранее, во время сборки.
            </p>
            <Link href="/products" className="btn btn-primary btn-lg">
              Перейти в каталог
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
