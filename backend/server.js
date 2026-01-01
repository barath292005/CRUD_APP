const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// ✅ ADD THIS LINE (IMPORT ROUTES)
const userRoutes = require("./routes/userRoutes");

const app = express();

// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());

// ✅ CONNECT ROUTES HERE
app.use("/users", userRoutes);

// ✅ MONGODB CONNECTION
mongoose
  .connect("mongodb://127.0.0.1:27017/merncrud")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
