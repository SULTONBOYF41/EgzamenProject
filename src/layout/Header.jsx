import { Link } from "react-router-dom";
import LogoIcon from "../assets/icons/LogoIcon";
import SearchBtn from "../assets/icons/SearchBtn";
import CartBtn from "../assets/icons/CartBtn";

function Header() {

  

  return (
    <header className="header">
      <div className="container">
        <div className="header-wrap">
          <div className="header-logo">
            <Link to="/">
              <LogoIcon />
            </Link>
          </div>
        
          <nav className="header-nav">
            <Link to="/" className="header-nav-title">Home</Link>
            <Link to="/shop" className="header-nav-title">Shop</Link>
            <Link to="/care" className="header-nav-title">Plant Care</Link>
            <Link to="/blog" className="header-nav-title">Blogs</Link>
          </nav>
          <div className="header-right">
            <Link>
              <SearchBtn />
            </Link>
            <Link to="/cart" className="header__link-item" >
              <CartBtn />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
