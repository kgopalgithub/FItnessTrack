import mongoose from "mongoose";

const routineSchema = new mongoose.Schema({
    user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
          },
    day: String,
    workout: String,
  });
  export default mongoose.model("Routine", routineSchema);
