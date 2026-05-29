import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">
        <h2>Super </h2>
      </Link>

      <input type="text" placeholder="Buscar productos..." />
    </nav>
  );
}

export default Navbar;
