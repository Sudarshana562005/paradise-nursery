import products from "../data/product.js";
import ProductCard from "../components/ProductCard.jsx";
import Header from "../components/Header.jsx";

export default function ProductsPage() {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div>
      <Header />
      <div style={{ padding: "2rem" }}>
        {categories.map(category => (
          <div key={category} style={{ marginBottom: "2rem" }}>
            <h2>{category}</h2>
            <div className="products-container">
              {products
                .filter(p => p.category === category)
                .map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
