import mongoose, { Schema, Document, Types } from "mongoose";
import {
  StudentType,
  InstitutionType,
  SkillLevel,
  StudentLanguage,
  LearningGoal,
  LearningStyle,
  ProgressSharing,
  Gender,
} from "../type";

export interface IStudent extends Document {
  userId: Types.ObjectId; // Reference to common User table
  profilePhoto?: string;
  gender: Gender;
  twoFactorEnabled: { type: Boolean; default: false };
  studentType: StudentType;
  currentGrade?: string;
  institutionName?: string;
  institutionType?: InstitutionType;
  currentSkillLevel?: SkillLevel;
  preferredLanguage?: StudentLanguage;
  timeZone?: string;
  country?: string;
  state?: string;
  preferredLearningModules?: string[];
  learningGoals?: LearningGoal;
  availableStudyHoursPerWeek?: number;
  preferredLearningStyle?: LearningStyle;
  parentGuardianName?: string;
  guardianContactNumber?: string;
  guardianEmail?: string;
  parentInstitutionProgressSharing?: ProgressSharing;
}

const studentSchema = new Schema<IStudent>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    profilePhoto: { type: String }, // store file path or URL
    gender: {
      type: String,
      enum: Object.values(Gender),
      required: true,
      default: Gender.Other,
    },

    twoFactorEnabled: { type: Boolean, default: false },
    studentType: {
      type: String,
      enum: Object.values(StudentType),
      required: true,
      default: StudentType.School,
    },

    currentGrade: { type: String, default: null },
    institutionName: { type: String, default: null },
    institutionType: {
      type: String,
      enum: Object.values(InstitutionType),
      default: null,
    },
    currentSkillLevel: {
      type: String,
      enum: Object.values(SkillLevel),
      default: SkillLevel.Beginner,
    },
    preferredLanguage: {
      type: String,
      enum: Object.values(StudentLanguage),
      default: StudentLanguage.English,
    },
    timeZone: { type: String, default: null },
    country: { type: String, default: null },
    state: { type: String, default: null },

    preferredLearningModules: { type: [String], default: [] },
    learningGoals: {
      type: String,
      enum: Object.values(LearningGoal),
      default: null,
    },
    availableStudyHoursPerWeek: { type: Number, default: 0 },

    preferredLearningStyle: {
      type: String,
      enum: Object.values(LearningStyle),
      default: LearningStyle.Mixed,
    },

    parentGuardianName: { type: String, default: null },
    guardianContactNumber: { type: String, default: null },
    guardianEmail: { type: String, default: null },

    parentInstitutionProgressSharing: {
      type: String,
      enum: Object.values(ProgressSharing),
      default: ProgressSharing.No,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IStudent>("Student", studentSchema);
