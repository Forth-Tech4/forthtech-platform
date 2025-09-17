import mongoose, { Schema, Document } from "mongoose";

export interface IPredefinedQuestion extends Document {
  questionText: string;
}

const predefinedQuestionSchema = new Schema<IPredefinedQuestion>({
  questionText: { type: String, required: true, unique: true },
});

export default mongoose.model<IPredefinedQuestion>(
  "PredefinedQuestion",
  predefinedQuestionSchema
);
