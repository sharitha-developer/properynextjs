import { Schema, model, models } from "mongoose";
import { Model } from "mongoose";
import { UserInterface } from "@/utilTypes/User";

const UserSchema = new Schema<UserInterface>(
  {
    email: {
      type: String,
      unique: [true, "Email already exists"],
      required: [true, "Email is required"],
    },
    username: {
      type: String,
      required: [true, "Username is required"],
    },
    image: {
      type: String,
    },
    bookmarks: {
      type: Schema.Types.ObjectId,
      ref: "Property",
    },
  },
  {
    timestamps: true,
  }
);

const User: Model<UserInterface> =
  (models.User as Model<UserInterface>) ||
  model<UserInterface>("User", UserSchema);

export default User;
