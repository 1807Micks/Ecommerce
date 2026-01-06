import { NavLink, useNavigate, useSearchParams } from "react-router";
import "./Header.css";
import CartIcon from "../assets/images/icons/cart-icon.png";
import SearchIcon from "../assets/images/icons/search-icon.png";
import LogoWhite from "../assets/images/logo-white.png";
import MobileLogoWhite from "../assets/images/mobile-logo-white.png";
import { useState } from "react";

export default function Header({ cart = [] }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // I need to use a different variable name since "search"
  // is already being used below.
  const searchText = searchParams.get("search");

  // || '' is a shortcut. It means if searchText does not exist
  // it will use a default value of ''.
  const [search, setSearch] = useState(searchText || "");

  const updateSearchInput = (event) => {
    const v = event.target.value;
    setSearch(v);
    if (v === "") {
      navigate("/");
    }
  };

  const searchProducts = () => {
    navigate(search ? `/?search=${search}` : "/");
  };
  let totalQuantity = 0;

  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo" src={LogoWhite} data-testid="header-logo" />
          <img
            className="mobile-logo"
            src={MobileLogoWhite}
            data-testid="header-mobile-logo"
          />
        </NavLink>
      </div>
      <div className="middle-section">
        <input
          className="search-bar"
          type="text"
          placeholder="Search"
          value={search}
          onChange={updateSearchInput}
          onKeyDown={(e) => {
            if (e.key === "Enter") searchProducts();
          }}
          data-testid="header-search-bar"
        />

        <button
          className="search-button"
          onClick={searchProducts}
          data-testid="header-search-button"
        >
          <img className="search-icon" src={SearchIcon} />
        </button>
      </div>

      <div className="right-section">
        <NavLink
          className="orders-link header-link"
          to="/orders"
          readOnly
          data-testid="header-orders-link"
        >
          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink
          className="cart-link header-link"
          to="/checkout"
          data-testid="header-cart-link"
        >
          <img className="cart-icon" src={CartIcon} />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}
