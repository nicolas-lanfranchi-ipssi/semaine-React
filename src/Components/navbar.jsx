import {Link} from "react-router";

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white px-6 py-4 flex items-center gap-6 shadow-md">
      <Link to="/" className="font-medium hover:text-blue-300 transition">
        Accueil
      </Link>

      <Link to="/rechercher-un-livre" className="font-medium hover:text-blue-300 transition">
        Rechercher un livre
      </Link>
    </nav>
  );
};

export default Navbar