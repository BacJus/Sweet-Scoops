import React from "react";

function FlavorCard({ flavor, onViewDetails }) {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
                src={flavor.image}
                alt={flavor.name}
                className="w-full h-56 object-cover"
            />

            <div className="p-5">
                <h2 className="text-xl font-bold text-pink-800">
                    {flavor.name}
                </h2>

                <p className="text-gray-700 mt-2">
                    {flavor.description}
                </p>

                <p className="font-bold text-pink-700 mt-3">
                    {flavor.price}
                </p>

                <button
                    onClick={() => onViewDetails(flavor)}
                    className="mt-4 bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700"
                >
                    View Details
                </button>
            </div>
        </div>
    );
}

export default FlavorCard;