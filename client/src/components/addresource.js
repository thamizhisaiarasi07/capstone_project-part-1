
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getToken, handleAuthResponse } from "./auth";

function AddResource() {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const admin = getToken();

            const response = await fetch("https://women-support-portal-backend.onrender.com/resources", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    name: admin.name,
                    password: admin.password
                },
                body: JSON.stringify({
                    title,
                    category,
                    description,
                    contactNumber,
                    websiteLink
                })
            });

            const data = await response.json();
            if (!handleAuthResponse(response, navigate)) return;

            if (response.ok) {
                alert("Resource Added Successfully!");

                setTitle("");
                setCategory("");
                setDescription("");
                setContactNumber("");
                setWebsiteLink("");
            } else {
                alert(data.message || "Failed to add resource");
            }

        } catch (error) {
            console.log("Error:", error);
            alert("Server connection failed");
        }
    };

    return (
        <div>
            <h1>Add Resource</h1>

            <form onSubmit={handleSubmit}>
                <label>Title:</label>
                <br />
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <label>Category:</label>
                <br />
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Women's Rights">Women's Rights</option>
                    <option value="Government Schemes">Government Schemes</option>
                    <option value="Helplines">Helplines</option>
                    <option value="Support Organizations">Support Organizations</option>
                </select>

                <br /><br />

                <label>Description:</label>
                <br />
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    minLength="20"
                    required
                />

                <br /><br />

                <label>Contact Number:</label>
                <br />
                <input
                    type="text"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                />

                <br /><br />

                <label>Website Link:</label>
                <br />
                <input
                    type="url"
                    value={websiteLink}
                    onChange={(e) => setWebsiteLink(e.target.value)}
                />

                <br /><br />

                <button type="submit">Add Resource</button>
            </form>
        </div>
    );
}

export default AddResource;
