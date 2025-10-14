import { useState } from "react";
import { Menu, X, ShoppingCart, Moon, Sun } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "./CartContext";
import { useTheme } from "./UseTheme";

function NavbarHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useCart();
  const { theme, toggleTheme } = useTheme(); //initialize useTheme in this component

  const activeClass ="text-blue-600 border-b-2 border-blue-600 transition px-3";
  const inactiveClass = "text-gray-700 hover:text-blue-600 transition px-3";
  
  return(
    <header className="fixed top-0 left-0 w-full z-50 bg-blue-100/90 dark:bg-gray-800/90 backdrop-blur-md dark:text-white shadow-md transition-colors duration-300">

      <div>
        {/*flex Container */}
        <div className="flex items-center justify-between h-16 px-4">
          {/* Logo */ }
          <Link to="/" className="flex-shrink-0 cursor-pointer">
            <img className="p-2 h-14 w-auto object-contain" src="/assets/logo.png" alt="Logo" />
          </Link>

          {/* Desktop menu */}
            <nav className="hidden md:flex space-x-6 items-center">
              
              <NavLink to="/"  className={({ isActive }) => `${isActive ? activeClass : inactiveClass} text-gray-900`}>Home</NavLink>
              <NavLink to="/about" className={({ isActive }) => `${isActive ? activeClass : inactiveClass} text-gray-900`}>About</NavLink>
              <NavLink to ="/contact" className={({ isActive }) => `${isActive ? activeClass : inactiveClass}  text-gray-900`}>Contact Us</NavLink>

            {/* Cart Button with icon */}
              <Link to="/cart" className="relative text-blue-600 flex items-center px-3">
                <ShoppingCart className="h-6 w-6"/>
                   {cart.length > 0 && (
                 <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {cart.length}
                 </span>
                )}
              </Link>
              {/* Theme toggle button */}
              <button onClick={toggleTheme} className="ml-2 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
                {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </button>
            </nav>

            {/* Hamburger menu */}
            <div className="md:hidden bg-white dark:bg-gray-800 shadow-md transition-colors duration-300">
              <button
               onClick={() => setIsOpen(!isOpen)}
               className="text-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-800 text-black dark:text-white transition-colors duration-300">
          <nav className="px-4 py-4 space-y-2">
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => (isActive ? activeClass : inactiveClass)}

            >
             Products
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => (isActive ? activeClass : inactiveClass) + "dark:text-white"}

            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => (isActive ? activeClass : inactiveClass)}

            >
              Contact
            </NavLink>
            <Link
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="relative flex items-center text-blue-600"
            >
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute -top-2 left-5 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>
            <button
              onClick={toggleTheme}
              className="mt-2 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 flex items-center"
            >
              {theme === "light" ? <Moon className="h-5 w-5 " /> : <Sun className="h-5 w-5" />}
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
export default NavbarHeader;