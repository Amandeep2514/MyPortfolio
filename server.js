import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import router from "./server/assets-router.js";
import contactRoutes from "./server/routes/contact.routes.js";
import projectRoutes from "./server/routes/project.routes.js";
import qualificationRoutes from "./server/routes/qualification.routes.js";
import userRoutes from "./server/routes/user.routes.js";
import authRoutes from "./server/routes/auth.routes.js";

const app = express();

// Database connection setup
const DB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/Portfolio";

mongoose
  .connect(DB_URI)
  .then(() => {
    console.log("Connected to the database successfully!");
  })
  .catch((err) => {
    console.log("Cannot connect to the database!", err);
    process.exit();
  });

// Middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Assets router
app.use("/src", router);

// Required welcome message JSON endpoint
app.get("/", (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});

// Register API Routes
app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/qualifications", qualificationRoutes);
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

export default app;