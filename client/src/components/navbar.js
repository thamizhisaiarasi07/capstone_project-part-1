
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2>Women Support Portal</h2>

            <Link to="/">Home</Link>
            <Link to="/womens-rights">Women's Rights</Link>
            <Link to="/government-schemes">Government Schemes</Link>
            <Link to="/helplines">Helplines</Link>
            <Link to="/support-organizations">Support Organizations</Link>
            <Link to="/admin-login">Admin</Link>
        </nav>
    );
}

export default Navbar;
