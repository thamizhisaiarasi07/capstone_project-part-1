
import React from "react";

function Home() {
    return (
        <div className="home">
            <h1>Women Support and Awareness Portal</h1>

            <p>
                Welcome to the Women Support and Awareness Portal.
                Our goal is to provide information about women's rights,
                government schemes, helplines and support organizations.
            </p>

            <h2>Explore Our Services</h2>

            <div className="home-sections">
                <div>
                    <h3>Women's Rights</h3>
                    <p>Learn about women's rights and legal protection.</p>
                </div>

                <div>
                    <h3>Government Schemes</h3>
                    <p>Explore government schemes available for women.</p>
                </div>

                <div>
                    <h3>Helplines</h3>
                    <p>Find important emergency and support numbers.</p>
                </div>

                <div>
                    <h3>Support Organizations</h3>
                    <p>Find organizations that provide support to women.</p>
                </div>
            </div>
        </div>
    );
}

export default Home;
