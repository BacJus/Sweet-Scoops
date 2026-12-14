import React from "react";

function FlavorModal({ flavor, onClose }) {
    if(!flavor) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className ="bg-white rounded-xl p-6 max-w-md w-full shadow-xl">
                <h2 className="text-2xl font-bold text-pink-700 mb-3">
                    {flavor.name}
                </h2>

                <img
                    src={flavor.image}
                    alt={flavor.name}
                    className="w-full h-48 object-cover rounded-lg"
                />

                <h3 className="font-bold mt-4 text-pink-800">
                    Ingredients
                </h3>

                <p className="text-gray-700 mt-2">
                    {flavor.ingredients}
                </p>

                <button
                    onClick={onClose}
                    className="mt-5 bg-pink-600 text-white px-5 py-2 rounded-lg hover:bg-pink-700"
                    >
                        Close
                    </button>
                </div>
            </div>
    );
}

export default FlavorModal;