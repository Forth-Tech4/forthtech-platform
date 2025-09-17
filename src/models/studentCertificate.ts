import mongoose, { Schema, Document, Types } from "mongoose";

export interface ICertificate extends Document {
  studentId: Types.ObjectId;
  title: string;
  fileUrl: string;
  issuedBy: string;
  issueDate: Date;
  status: "Pending" | "Approved" | "Rejected";
}

const certificateSchema = new Schema<ICertificate>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: "Student", required: true },
    title: { type: String, required: true },
    fileUrl: { type: String, required: true },
    issuedBy: { type: String, default: null },
    issueDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model<ICertificate>("Certificate", certificateSchema);
