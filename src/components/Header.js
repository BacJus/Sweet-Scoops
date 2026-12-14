import React from "react";

function Header({ title, subtitle }) {
    return (
        <header className="bg-pink-50 text-center py-12 px-6">
            <h1 className="text-4xl font-bold text-pink-800">
                {title}
            </h1>

            <p className="mt-3 text-gray-600">
                {subtitle}
            </p>
        </header>
    );
}

export default Header;