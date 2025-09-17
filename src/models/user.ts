import mongoose, { Schema, Document, Types } from "mongoose";

export interface IUser extends Document {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  password?: string;
  role: Types.ObjectId;
  dob: Date;
}

const userSchema = new Schema<IUser>({
  firstName: { type: String, required: true },
  middleName: { type: String },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobileNumber: { type: String, required: true },
  password: { type: String, required: true, minlength: 8 },
  role: { type: Schema.Types.ObjectId, ref: "Role", required: true },
  dob: { type: Date, required: true },
});

export default mongoose.model<IUser>("User", userSchema);
