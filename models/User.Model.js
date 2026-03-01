import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: "Username is required",
    },
    email: {
      type: String,
      required: "Email is required",
      unique: "Email already exists",
      match: [/.+\@.+\..+/, "Please fill a valid email address"],
    },
    userRole: {
      type: String,
      enum: ["Admin", "User"],
      default: "User",
    },
    phoneNumber: {
      type: String,
    },
    password: {
      type: String,
      minlength: [6, "Password must be at least 6 characters"],
    },
    resetPasswordToken: {
      type: String,
    },
    resetPasswordTokenExpiry: {
      type: Date,
    },
    profilePicture: {
      url: {
        type: String,
      },
      public_id: {
        type: String,
      },
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", UserSchema);

export default User;
