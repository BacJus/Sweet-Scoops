import React, {useState } from "react";

function Carousel() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            image: "/images/strawberry.jpg",
            name: "Strawberry",
            description: "A sweet and refreshing favorite."
        },
         {
            image: "/images/mint.jpg",
            name: "Mint",
            description: "Cool mint mixed with chocolate chips."
        },
         {
            image: "/images/caramel.jpg",
            name: "Salted Caramel",
            description: "Creamy caramel with a touch of salt."
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((currentSlide + 1) % slides.length);
    };

    const previousSlide = () => {
        setCurrentSlide(
            (currentSlide - 1 + slides.length) % slides.length
        );
    };

    return (
        <div className="max-w-3xl mx-auto px-6 py-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <img
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].name}
                    className="w-full h-72 object-cover"
                />

                <div className="p-6 text-center">
                    <h2 className="text-2xl font-bold text-pink-700">
                        {slides[currentSlide].name}
                    </h2>
            
                <p className="text-gray-600 mt-2">
                    {slides[currentSlide].description}
                </p>

                <div className="flex justify-center gap-4 mt-5">
                    <button
                        onClick={previousSlide}
                        className="bg-pink-600 text-white px-5 py-2 rounded-lg hover:bg-pink-700"
                    >
                        Previous
                    </button>

                    <button
                        onClick={nextSlide}
                        className="bg-pink-600 text-white px-5 py-2 rounded-lg hover:bg-pink-700"
                    >
                        Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Carousel;