
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getToken, handleAuthResponse } from "./auth";

function EditResource() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");

    useEffect(() => {
        fetch(`https://women-support-portal-backend.onrender.com/resources/${id}`)
            .then((response) => response.json())
            .then((data) => {
                setTitle(data.title);
                setCategory(data.category);
                setDescription(data.description);
                setContactNumber(data.contactNumber || "");
                setWebsiteLink(data.websiteLink || "");
            })
            .catch((error) => console.log("Error:", error));
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const admin = getToken();

            const response = await fetch(`https://women-support-portal-backend.onrender.com/resources/${id}`, {
                method: "PUT",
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
                alert("Resource Updated Successfully!");
                navigate("/admin-dashboard");
            } else {
                alert(data.message || "Update Failed");
            }
        } catch (error) {
            console.log("Error:", error);
            alert("Server connection failed");
        }
    };

    return (
        <div>
            <h1>Edit Resource</h1>

            <form onSubmit={handleUpdate}>
                <label>Title:</label>
                <br />
                <input value={title} onChange={(e) => setTitle(e.target.value)} required />

                <br /><br />

                <label>Category:</label>
                <br />
                <select value={category} onChange={(e) => setCategory(e.target.value)} required>
                    <option value="Women's Rights">Women's Rights</option>
                    <option value="Government Schemes">Government Schemes</option>
                    <option value="Helplines">Helplines</option>
                    <option value="Support Organizations">Support Organizations</option>
                </select>

                <br /><br />

                <label>Description:</label>
                <br />
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} minLength="20" required />

                <br /><br />

                <label>Contact Number:</label>
                <br />
                <input value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} />

                <br /><br />

                <label>Website Link:</label>
                <br />
                <input type="url" value={websiteLink} onChange={(e) => setWebsiteLink(e.target.value)} />

                <br /><br />

                <button type="submit">Update Resource</button>
            </form>
        </div>
    );
}

export default EditResource;
