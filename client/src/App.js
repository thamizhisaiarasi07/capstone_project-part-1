
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Home from "./components/home";
import WomensRights from "./components/womensrights";
import GovernmentSchemes from "./components/governmentschemes";
import Helplines from "./components/helplines";
import SupportOrganizations from "./components/supportorganizations";
import AdminLogin from "./components/adminlogin";
import AdminDashboard from "./components/admindashboard";
import AddResource from "./components/addresource";
import EditResource from "./components/editresource";
import ProtectedRoute from "./components/protectedroute";
import "./App.css";
function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/womens-rights" element={<WomensRights />} />
                <Route path="/government-schemes" element={<GovernmentSchemes />} />
                <Route path="/helplines" element={<Helplines />} />
                <Route path="/support-organizations" element={<SupportOrganizations />} />
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/admin-dashboard" element={<AdminDashboard />} />
                    <Route path="/add-resource" element={<AddResource />} />
                    <Route path="/edit-resource/:id" element={<EditResource />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
