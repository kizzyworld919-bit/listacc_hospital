import { NavLink } from "react-router-dom";


const Navbar = () => {
  const activeStyle = "text-blue-600 font-bold border-b-2 border-blue-600";
  const idleStyle = "text-gray-600 hover:text-blue-500 transition";

  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-blue-700">CityHospital 🏥</h1>
      <ul className="flex gap-8">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? activeStyle : idleStyle)}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/services"
            className={({ isActive }) => (isActive ? activeStyle : idleStyle)}
          >
            Services
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? activeStyle : idleStyle)}
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? activeStyle : idleStyle)}
          >
            Contact
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/Login"
            className={({ isActive }) => (isActive ? activeStyle : idleStyle)}
          >
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
