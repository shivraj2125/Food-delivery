import React from "react";
import "./Header.css";
const Header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p>
          Hungry? Don’t wait! Get your favorite meals from the best restaurants
          delivered hot and fresh, right to your doorstep. We promise speed,
          taste, and freshness in every bite.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
