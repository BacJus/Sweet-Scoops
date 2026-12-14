import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="bg-pink-100 shadow-md">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

                <NavLink to="/" className="text-2xl font-bold text-pink-700">
                    Sweet Scoops
                </NavLink>

                <button
                    className="md:hidden text-3xl text-pink-700"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>

                <div className={`${menuOpen ? "flex" : "hidden"} md:flex flex-col md:flex-row gap-6 absolute md:static top-16 left-0 w-full md:w-auto bg-pink-100 md:bg-transparent p-6 md:p-0 z-10`}>

                    <NavLink to="/" onClick={closeMenu} className="text-pink-800 hover:text-pink-500">
                        Home
                    </NavLink>

                    <NavLink to="/flavors" onClick={closeMenu} className="text-pink-800 hover:text-pink-500">
                        Flavors
                    </NavLink>

                    <NavLink to="/about" onClick={closeMenu} className="text-pink-800 hover:text-pink-500">
                        About
                    </NavLink>

                    <NavLink to="/contact" onClick={closeMenu} className="text-pink-800 hover:text-pink-500">
                        Contact
                    </NavLink>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;