import mongoose, { Schema, Document, Types } from "mongoose";
import {
  Gender,
  SpecializationDomain,
  PublishingRights,
  IDType,
  Language,
  StudentDataAccessLevel,
  VerificationStatus,
  DocumentVerificationStatus,
} from "../type";

export interface IAdmin extends Document {
  userId: Types.ObjectId; 
  profilePhoto?: string;
  gender?: Gender;
  password: string;
  twoFactorEnabled?: boolean;
  securityQuestions: { question: string; answer: string }[];
  governmentIdType: IDType;
  governmentIdNumber: string;
  idDocumentFront: string;
  idDocumentBack: string;
  preferredLanguage: Language;
  timeZone: string;
  country: string;
  state: string;
  specializationDomain: SpecializationDomain;
  moduleAssignment: string[];
  publishingRights: PublishingRights;
  yearsOfExperience: number;
  highestQualification: string;
  professionalCertifications?: string[];
  professionalPortfolio?: string;
  linkedInProfile: string;
  referenceContact: string;
  studentDataAccessLevel: StudentDataAccessLevel;
  verificationStatus: VerificationStatus;
  superAdminReviewerId: string;
  approvalDate: Date;
  rejectionReason?: string;
  documentVerificationStatus: DocumentVerificationStatus;
}

const adminSchema = new Schema<IAdmin>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    gender: { type: String, enum: Object.values(Gender) },
    profilePhoto: { type: String }, // store file path or URL
    password: { type: String, required: true },
    twoFactorEnabled: { type: Boolean, default: false },
    governmentIdType: {
      type: String,
      enum: Object.values(IDType),
      required: true,
    },
    governmentIdNumber: { type: String, required: true },
    idDocumentFront: { type: String, required: true },
    idDocumentBack: { type: String, required: true },
    preferredLanguage: {
      type: String,
      enum: Object.values(Language),
      required: true,
    },
    timeZone: { type: String, required: true },
    country: { type: String, required: true },
    state: { type: String, required: true },
    specializationDomain: {
      type: String,
      enum: Object.values(SpecializationDomain),
      required: true,
    },
    moduleAssignment: [{ type: String, required: true }],
    publishingRights: {
      type: String,
      enum: Object.values(PublishingRights),
      required: true,
    },
    yearsOfExperience: { type: Number, required: true },
    highestQualification: { type: String, required: true },
    professionalCertifications: [{ type: String }],
    professionalPortfolio: { type: String },
    linkedInProfile: { type: String, required: true },
    referenceContact: { type: String, required: true },
    studentDataAccessLevel: {
      type: String,
      enum: Object.values(StudentDataAccessLevel),
      required: true,
    },
    verificationStatus: {
      type: String,
      enum: Object.values(VerificationStatus),
      default: VerificationStatus.Pending,
      required: true,
    },
    superAdminReviewerId: { type: String, required: true },
    approvalDate: { type: Date, required: true },
    rejectionReason: { type: String },
    documentVerificationStatus: {
      type: String,
      enum: Object.values(DocumentVerificationStatus),
      default: DocumentVerificationStatus.Pending,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IAdmin>("Admin", adminSchema);
