import mongoose, { Schema, Document } from "mongoose";

export interface IRole extends Document {
  name: "superadmin" | "admin" | "student" | "mentor";
  description: string;
  permissions: string[];
}

const roleSchema = new Schema<IRole>({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  permissions: [{ type: String }],
});

export default mongoose.model<IRole>("Role", roleSchema);
