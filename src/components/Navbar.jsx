import { NavLink } from "react-router-dom";
import "./Navbar.css";

// NavLink est un Link qui ajoute la classe "active" sur la page courante
function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Accueil</NavLink>
      <NavLink to="/etudiants">Étudiants</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  );
}

export default Navbar;
