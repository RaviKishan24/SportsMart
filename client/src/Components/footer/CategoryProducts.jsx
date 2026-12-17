import "./CategoryProducts.css";
function CategoryProducts({ kicker, title, description, products = [] }) {
  return (
    <section className="cat-page">
      <header className="cat-header">
        <span className="cat-kicker">{kicker}</span>
        <h1 className="cat-title">{title}</h1>
        {description && <p className="cat-desc">{description}</p>}
      </header>

      <div className="cat-grid">
        {products.map((p, i) => (
          <article className="cat-card" key={i}>
            <div className="cat-img-wrap">
              <img
                src={p.images?.[0] || ""}
                alt={p.title}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="cat-card-body">
              <h2 className="cat-card-title">{p.title}</h2>

              <div className="cat-prices">
                <span className="cat-price">{p.price}</span>
                {p.originalPrice && (
                  <span className="cat-price-old">{p.originalPrice}</span>
                )}
              </div>

              <p className="cat-card-desc">{p.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CategoryProducts;
