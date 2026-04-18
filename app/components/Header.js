export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="header__left">
          <a href="/" className="header__brand" aria-label="Microsoft Home">
            <img src="/logo.svg" alt="Microsoft" className="header__logo" />
          </a>
          <nav className="header__nav" aria-label="Primary">
            <a className="header__nav-link" href="#">Microsoft 365</a>
            <a className="header__nav-link" href="#">Teams</a>
            <a className="header__nav-link" href="#">Windows</a>
            <a className="header__nav-link" href="#">Surface</a>
            <a className="header__nav-link" href="#">Xbox</a>
            <a className="header__nav-link" href="#">الدعم</a>
          </nav>
        </div>
        <div className="header__right">
          <a className="header__nav-link" href="#">الكل من Microsoft</a>
          <a className="header__nav-link" href="#">البحث</a>
          <a className="header__nav-link" href="#">تسجيل الدخول</a>
        </div>
      </div>
    </header>
  );
}
