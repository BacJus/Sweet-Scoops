import React from "react";
import Header from "../components/Header";

function Contact() {
    return (
        <div>
            <Header
                title="Contact Sweet Scoops"
                subtitle="We would love to hear from you!"
            />

            <div className="max-w-5xl mx-auto px-6 py-10">

                {/* Store Interior Image */}
                <img
                    src="/images/shop.png"
                    alt="Sweet Scoops Interior"
                    className="w-full h-auto rounded-xl shadow-md mb-10"
                />

                {/* Contact Information */}
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-pink-700 mb-5">
                        Get in Touch
                    </h2>

                    <p className="text-gray-700 mb-8">
                        Have a question about our flavors or want to learn more
                        about Sweet Scoops? Feel free to contact us!
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-gray-700">

                        <div>
                            <h3 className="font-bold text-pink-800 text-lg">
                                Address
                            </h3>
                            <p>422 Scoops Street, Indianapolis, IN 46202</p>
                        </div>

                        <div>
                            <h3 className="font-bold text-pink-800 text-lg">
                                Phone
                            </h3>
                            <p>(317) 555-6731</p>
                        </div>

                        <div>
                            <h3 className="font-bold text-pink-800 text-lg">
                                Email
                            </h3>
                            <p>sweetscoops@gmail.com</p>
                        </div>

                        <div>
                            <h3 className="font-bold text-pink-800 text-lg">
                                Business Hours
                            </h3>
                            <p> Monday - Friday 10 am - 6 pm</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;