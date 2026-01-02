import React from "react";

function Navbar({ active, setActive }) {
  const menuItems = ["Home", "Exercise", "About"];
  return (
    <nav className="navbar">
      <h2 className="logo">RAG - Chunking - Embeddings</h2>
      <ul className="nav-links">
        {menuItems.map((item) => (
          <li
            key={item}
            className={active === item ? "active" : ""}
            onClick={() => setActive(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
