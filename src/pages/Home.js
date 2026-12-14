import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Carousel from "../components/Carousel";

function Home() {
    return (
        <div>
            <Header
            title="Welcome to Sweet Scoops"
            subtitle="Fresh, delicious ice cream for any occasion!"
            />

            <div className="text-center py-8 px-6">
                <h2 className="text-3xl font-bold text-pink-700">
                    Come try your favorite Flavors
                </h2>

                <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                    From classic vanilla to our delicious salted caramel,
                    Sweet Scoops has a flavor for everyone.
                </p>

                <Link
                    to="/flavors"
                    className="inline-block mt-5 bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700"
                >
                    Explore Our Flavors
                </Link>
            </div>

            <div className="text-center mt-6">
                <h2 className="text-3xl font-bold text-pink-700">
                    Top 3 Flavors
                </h2>
                <p className="text-gray-600 mt-2">
                    Check out some of our Customer Favorites!
                </p>
            </div>
            <Carousel />
        </div>
    );
}

export default Home;