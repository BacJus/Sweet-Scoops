import React, { useState } from "react";

function Accordion({ items }) {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleSection = (index) => {
        if (openIndex === index) {
            setOpenIndex(null);
        } else {
            setOpenIndex(index);
        }
    };

    return (
        <div className="max-w-3xl mx-auto mt-8 space-y-3">
            {items.map((item, index) => (
                <div key={index} className="border border-pink-200 rounded-lg overflow-hideen">
                    <button
                        onClick={() => toggleSection(index)}
                        className="w-full text-left bg-pink-100 p-4 font-bold text-pink-800 hover:bg-pink-200"
                    >
                        {item.title}
                        <span className="float-right">
                            {openIndex === index ? "-" : "+"}
                        </span>
                    </button>

                    {openIndex === index && (
                        <div className="bg-white p-4 text-gray-700">
                            {item.content}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default Accordion;