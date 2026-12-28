
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection - MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });

// Admin Schema
const adminSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

const Admin = mongoose.model("Admin", adminSchema);

// Admin Authentication Middleware
const verifyAdmin = async (req, res, next) => {
    try {
        const { name, password } = req.headers;

        if (!name || !password) {
            return res.status(401).json({
                message: "Admin login required"
            });
        }

        const admin = await Admin.findOne({ name: name });

        if (!admin || admin.password !== password) {
            return res.status(401).json({
                message: "Unauthorized admin"
            });
        }

        next();

    } catch (error) {
        res.status(500).json({
            message: "Admin verification error",
            error: error.message
        });
    }
};

// Admin Login API
app.post("/admin/login", async (req, res) => {
    try {
        const { name, password } = req.body;

        const admin = await Admin.findOne({ name: name });

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }

        if (admin.password !== password) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        res.status(200).json({
            message: "Admin Login Successful",
            admin: {
                id: admin._id,
                name: admin.name
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login Error",
            error: error.message
        });
    }
});

// Home Route
app.get("/", (req, res) => {
    res.send("Women Support and Awareness Portal Backend Running");
});

// Resource Schema
const resourceSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true,
        enum: [
            "Women's Rights",
            "Government Schemes",
            "Helplines",
            "Support Organizations"
        ]
    },

    description: {
        type: String,
        required: true,
        minlength: 20
    },

    contactNumber: {
        type: String
    },

    websiteLink: {
        type: String,
        validate: {
            validator: function(value) {
                if (!value) return true;

                try {
                    const url = new URL(value);
                    return url.protocol === "http:" || url.protocol === "https:";
                } catch (error) {
                    return false;
                }
            },
            message: "Please enter a valid website URL"
        }
    },

    dateAdded: {
        type: Date,
        default: Date.now
    }
});

const Resource = mongoose.model("Resource", resourceSchema);

// Get All Resources with Search and Category Filter
app.get("/resources", async (req, res) => {
    try {
        const { search, category } = req.query;

        let filter = {};

        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        if (category) {
            filter.category = category;
        }

        const resources = await Resource.find(filter);

        res.status(200).json(resources);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching resources",
            error: error.message
        });
    }
});

// Get Single Resource
app.get("/resources/:id", async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json(resource);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching resource",
            error: error.message
        });
    }
});

// Add Resource (Admin Only)
app.post("/resources", verifyAdmin, async (req, res) => {
    try {
        const {
            title,
            category,
            description,
            contactNumber,
            websiteLink
        } = req.body;

        const newResource = new Resource({
            title,
            category,
            description,
            contactNumber,
            websiteLink
        });

        await newResource.save();

        res.status(201).json({
            message: "Resource Added Successfully",
            resource: newResource
        });

    } catch (error) {
        res.status(400).json({
            message: "Error adding resource",
            error: error.message
        });
    }
});

// Update Resource (Admin Only)
app.put("/resources/:id", verifyAdmin, async (req, res) => {
    try {
        const updatedResource = await Resource.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedResource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource Updated Successfully",
            resource: updatedResource
        });

    } catch (error) {
        res.status(400).json({
            message: "Error updating resource",
            error: error.message
        });
    }
});

// Delete Resource (Admin Only)
app.delete("/resources/:id", verifyAdmin, async (req, res) => {
    try {
        const deletedResource = await Resource.findByIdAndDelete(
            req.params.id
        );

        if (!deletedResource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting resource",
            error: error.message
        });
    }
});

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
