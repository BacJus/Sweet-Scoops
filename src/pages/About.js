import React from "react";
import Header from "../components/Header";
import Accordion from "../components/Accordion";

function About() {
    const aboutItems = [
        {
            title: "Our Story",
            content:
                "Sweet Scoops is an ice cream shop created by Justin to bring you delicious and refreshing ice cream flavors! We offer classic favorites and fun choices for everyone to enjoy!"
        },
        {
            title: "Our Ingredients",
            content:
                "Our ice cream flavors feature ingredients such as milk, cream, sugar, fruit, chocolate, and flavorings. Each flavor has its own unique combination of ingredients!"
        },
        {
            title: "Our Commitment to Quality",
            content: 
                "We believe that ice cream should be great for everyone! Our goal is to offer a variety of flavors and a welcoming experience for our customers!"
        }
    ];

    return (
        <div>
            <Header
                title="About Sweet Scoops"
                subtitle="Learn more about our shop and what makes us special."
            />

            <div className="max-w-4xl mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-pink-700 text-center">
                    Get to Know us
                </h2>

                <p className="text-gray-600 text-center mt-3">
                    Explore the sections below to learn more about Sweet Scoops.
                </p>

                <Accordion items={aboutItems} />
            </div>
        </div>
    );
}

export default About;