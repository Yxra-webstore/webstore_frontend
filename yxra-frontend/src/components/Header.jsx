import logo from "../assets/yxra.png";
import { Link, useLocation } from "react-router-dom";
function Header() {
  const { pathname } = useLocation();
  const hideHeader = pathname === "/login" || pathname === "/signup";
  if (hideHeader) return null;
  return (
    <header>
      <div></div>
      <Link to="/">
        <img src={logo} alt="Yxra Logo" />
      </Link>
      <ul id="nav-link">
        <li className="nav-link"><Link to="/">Home</Link></li>
        <li className="nav-link"><Link to="/shop">Shop All</Link></li>
        <li className="nav-link"><Link to="/brands">Brands</Link></li>
        <li className="nav-link"><Link to="/login">Log in</Link></li>
      </ul>
    </header>
  );
}

export default Header;
