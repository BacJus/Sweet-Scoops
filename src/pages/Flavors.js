import React, { useState } from "react";
import Header from "../components/Header";
import FlavorCard from "../components/FlavorCard";
import FlavorModal from "../components/FlavorModal";
import FlavorsInfo from "../data/FlavorsInfo";

function Flavors() {
    const [selectedFlavor, setSelectedFlavor] = useState(null);

    return (
        <div>
            <Header
                title="Our Ice Cream Flavors"
                subtitle="Find your favorite flavor at Sweet Scoops!"
            />

            <div className="max-w-6xl mx-auto px-6 py-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {FlavorsInfo.map((flavor) => (
                        <FlavorCard
                            key={flavor.id}
                            flavor={flavor}
                            onViewDetails={setSelectedFlavor}
                        />
                    ))}
                </div>
            </div>

            <FlavorModal
                flavor={selectedFlavor}
                onClose={() => setSelectedFlavor(null)}
            />
        </div>
    );
}

export default Flavors;