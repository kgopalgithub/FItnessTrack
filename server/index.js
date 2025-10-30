import express from "express";
import * as dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import UserRoutes from "./routes/User.js";
import Routine from "./models/Routine.js";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true })); // for form data

app.use("/api/user/", UserRoutes);

// error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  return res.status(status).json({
    success: false,
    status,
    message,
  });
});

app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Hello developers from GFG",
  });
});

app.get("/routine", async (req, res) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ message: "No token provided. Unauthorized!" });
  }

  let decoded;
  try {
    decoded = jwt.verify(token.split(" ")[1], process.env.JWT);
  } catch (err) {
    return res.status(401).json({ message: "Invalid token", error: err.message });
  }

  try {
    const workouts = await Routine.find({ user: decoded.id });
    res.status(200).json(workouts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching workouts", error });
  }
});


// ✅ Add Routine
app.post("/routine", async (req, res) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: "No token provided. Unauthorized!" });
    }

    const decoded = await jwt.verify(token.split(" ")[1], process.env.JWT);
    if (!decoded || !decoded.id) {
      return res.status(401).json({ message: "Invalid token!" });
    }

    const userId = decoded.id;
    const newRoutine = new Routine({
      user: userId,
      day: req.body.day,
      workout: req.body.workout,
    });

    const savedRoutine = await newRoutine.save();
    res.status(201).json(savedRoutine);
  } catch (error) {
    res.status(500).json({ message: "Error adding routine", error });
  }
});

// ✅ Delete Routine
app.delete("/routine/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ message: "No token provided. Unauthorized!" });
    }

    const decoded = await jwt.verify(token.split(" ")[1], process.env.JWT);
    if (!decoded || !decoded.id) {
      return res.status(401).json({ message: "Invalid token!" });
    }

    const deletedWorkout = await Routine.findOneAndDelete({ _id: id, user: decoded.id });

    if (!deletedWorkout) {
      return res.status(404).json({ message: "Workout not found" });
    }

    res.status(200).json({ message: "Workout deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting workout", error });
  }
});

const connectDB = () => {
  mongoose.set("strictQuery", true);
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log("Connected to Mongo DB"))
    .catch((err) => {
      console.error("failed to connect with mongo");
      console.error(err);
    });
};

const startServer = async () => {
  try {
    connectDB();
    app.listen(8080, () => console.log("Server started on port 8080"));
  } catch (error) {
    console.log(error);
  }
};

startServer();
