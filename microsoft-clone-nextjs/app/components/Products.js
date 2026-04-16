const items = [
  { title: "Surface", desc: "أجهزة قوية للعمل والإبداع", img: "/hero.svg", cta1: "شراء الآن", cta2: "التعرّف على المزيد" },
  { title: "Windows 11", desc: "تجربة أكثر ذكاءً وسلاسة", img: "/hero.svg", cta1: "تنزيل", cta2: "الترقية" },
  { title: "Xbox Series", desc: "ألعاب بلا حدود", img: "/hero.svg", cta1: "شراء Xbox", cta2: "استعراض الألعاب" },
  { title: "Microsoft 365", desc: "إنجاز أكثر بتطبيقات Office", img: "/hero.svg", cta1: "جرب مجانًا", cta2: "الخطط والأسعار" },
];

export default function Products() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section__title">منتجاتنا</h2>
        <div className="grid">
          {items.map((it, i) => (
            <article className="card" key={i}>
              <img src={it.img} alt={it.title} className="card__img" />
              <div className="card__body">
                <h3 className="card__title">{it.title}</h3>
                <p className="card__desc">{it.desc}</p>
                <div className="card__actions">
                  <a className="btn btn--primary" href="#">{it.cta1}</a>
                  <a className="btn btn--outline" href="#">{it.cta2}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
