
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "./auth";

function AdminLogin() {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        if (isAuthenticated()) {
            navigate("/admin-dashboard", { replace: true });
        }
    }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:5000/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, password })
            });

            const data = await response.json();

            if (response.ok) {
                sessionStorage.setItem("adminToken", data.token);
                sessionStorage.setItem("adminName", data.admin.name);
                navigate("/admin-dashboard", { replace: true });
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.log("Login Error:", error);
            alert("Server connection failed");
        }
    };

    return (
        <div>
            <h1>Admin Login</h1>

            <form onSubmit={handleLogin}>
                <label>Admin Name:</label>
                <br />
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <br /><br />

                <label>Password:</label>
                <br />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default AdminLogin;
