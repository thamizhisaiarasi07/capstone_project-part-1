
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getToken, handleAuthResponse, logout } from "./auth";

function AdminDashboard() {
    const [resources, setResources] = useState([]);
    const navigate = useNavigate();

    const fetchResources = () => {
        fetch("https://women-support-portal-backend.onrender.com/resources")
            .then((response) => response.json())
            .then((data) => setResources(data))
            .catch((error) => console.log("Error:", error));
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this resource?")) {
            try {
                const admin = getToken();

                const response = await fetch(
                    `https://women-support-portal-backend.onrender.com/resources/${id}`,
                    {
                        method: "DELETE",
                        headers: {
                            name: admin.name,
                            password: admin.password
                        }
                    }
                );

                const data = await response.json();
                if (!handleAuthResponse(response, navigate)) return;

                if (response.ok) {
                    alert("Resource Deleted Successfully!");
                    fetchResources();
                } else {
                    alert(data.message || "Delete Failed");
                }
            } catch (error) {
                console.log("Error:", error);
            }
        }
    };

    return (
        <div>
            <h1>Admin Dashboard</h1>
            <button type="button" onClick={() => logout(navigate)}>Logout</button>

            <Link to="/add-resource">
                <button>Add Resource</button>
            </Link>

            <h2>Manage Resources</h2>

            {resources.map((resource) => (
                <div key={resource._id}>
                    <h3>{resource.title}</h3>
                    <p>{resource.category}</p>
                    <p>{resource.description}</p>

                    <Link to={`/edit-resource/${resource._id}`}>
                        <button>Edit</button>
                    </Link>

                    <button onClick={() => handleDelete(resource._id)}>
                        Delete
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default AdminDashboard;
