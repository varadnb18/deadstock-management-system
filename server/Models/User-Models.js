import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      // match: [
      //   /^[a-z][a-zA-Z0-9._-]*@[a-z0-9.-]+\.[a-z]{2,}$/,
      //   "Please enter a valid email address",
      // ],
    },
    password: {
      type: String,
      required: true,
      minlength: [8, "Password must be at least 8 characters long"],
      // match: [
      //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      //   "Password must contain uppercase, lowercase, number, and special char",
      // ],
    },
    role: {
      type: String,
      enum: [
        "Lab_Assistance",
        "Lab_Incharge",
        "DSR_Incharge",
        "HOD",
        "Central_DSR_Incharge",
        "Principal",
      ],
      default: "Lab_Assistance",
    },
    DepartmentId: { type: String, required: true },
    LabId: { type: String, default: "" },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },

    requestedAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", UserSchema);
export default User;
