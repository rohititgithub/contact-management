const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Contact = require("../models/Contact");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/contactDB");

// Save contact
app.post("/api/contact", async (req, res) => {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: "Contact saved" });
});

// Fetch contacts
app.get("/api/contact", async (req, res) => {
    const contacts = await Contact.find();
    res.json(contacts);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
