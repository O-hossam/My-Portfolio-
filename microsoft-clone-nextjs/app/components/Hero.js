export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content container">
        <h1 className="hero__title">مرحبًا بك في Microsoft</h1>
        <p className="hero__subtitle">اكتشف Windows وSurface وXbox وخدمات السحابة والمزيد</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <a className="btn btn--primary" href="#">استكشاف المنتجات</a>
          <a className="btn btn--outline" href="#">تعرّف على المزيد</a>
        </div>
      </div>
    </section>
  );
}
