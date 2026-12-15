const express = require("express");
const cors = require("cors");
const Incident = require("./models/Incident");
const User = require("./models/User");
const Contact = require("./models/Contact");

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("🚀 She Shield Backend is Running...");
});

// Register Route
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login Route
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ message: "User not found" });
    }
    if (user.password !== password) {
      return res.json({ message: "Wrong password" });
    }

    res.json({
      message: "Login successful",
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Save Contact Route
app.post("/contacts", async (req, res) => {
  try {
    const { name, phone } = req.body;
    const newContact = new Contact({ name, phone });
    await newContact.save();
    res.json({ message: "Contact saved successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Contacts Route
app.get("/contacts", async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete Contact Route
app.delete("/contacts/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Contact deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Save Incident (With Creator userId)
app.post("/incident", async (req, res) => {
  try {
    const { userId, type, lat, lng, description } = req.body;

    const newIncident = new Incident({
      userId,
      type,
      lat,
      lng,
      description,
    });

    await newIncident.save();
    res.json({ message: "Incident reported successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Incidents
app.get("/incident", async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ date: -1 });
    res.json(incidents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Creator-Only Delete Incident
app.delete("/incident/:id", async (req, res) => {
  try {
    const { userId } = req.body;
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({ message: "Incident not found" });
    }

    if (incident.userId !== userId) {
      return res.status(403).json({ message: "Unauthorized: Only creator can delete!" });
    }

    await Incident.findByIdAndDelete(req.params.id);
    res.json({ message: "Incident deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = app;