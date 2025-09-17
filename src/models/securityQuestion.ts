import mongoose, { Schema, Document, Types } from "mongoose";

export interface ISecurityQuestion extends Document {
  userId: Types.ObjectId; 
  question: Types.ObjectId;
  answer: string;
}

const securityQuestionSchema = new Schema<ISecurityQuestion>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  question: {
    type: Schema.Types.ObjectId,
    ref: "predefinedQuestion",
    required: true,
  },
  answer: { type: String, required: true },
});

export default mongoose.model<ISecurityQuestion>(
  "securityQuestion",
  securityQuestionSchema
);