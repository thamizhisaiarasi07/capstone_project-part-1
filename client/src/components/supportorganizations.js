
import React, { useEffect, useState } from "react";

function SupportOrganizations() {
    const [resources, setResources] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("https://women-support-portal-backend.onrender.com/resources?category=Support%20Organizations")
            .then((response) => response.json())
            .then((data) => setResources(data))
            .catch((error) => console.log("Error:", error));
    }, []);

    const filteredResources = resources.filter((resource) =>
        resource.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <h1>Support Organizations</h1>

            <input
                type="text"
                placeholder="Search resources..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredResources.length === 0 ? (
                <p>No resources found.</p>
            ) : (
                filteredResources.map((resource) => (
                    <div key={resource._id}>
                        <h2>{resource.title}</h2>
                        <p>{resource.description}</p>
                        <p>Contact: {resource.contactNumber || "Not available"}</p>
                        <a href={resource.websiteLink} target="_blank" rel="noreferrer">
                            Visit Website
                        </a>
                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default SupportOrganizations;
