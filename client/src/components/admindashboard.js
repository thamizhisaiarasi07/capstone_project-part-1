import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AdminDashboard() {
    const [resources, setResources] = useState([]);

    const fetchResources = () => {
        fetch("http://localhost:5000/resources")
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
                const response = await fetch(
                    `http://localhost:5000/resources/${id}`,
                    {
                        method: "DELETE",
                        headers: {
                            name: localStorage.getItem("adminName"),
                            password: "admin123"
                        }
                    }
                );

                const data = await response.json();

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