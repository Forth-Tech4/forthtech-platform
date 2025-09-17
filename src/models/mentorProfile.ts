import mongoose, { Schema, Document } from "mongoose";

export interface IMentorProfile extends Document {
  userId: mongoose.Types.ObjectId;
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  dateOfBirth: Date;
  gender?: "Male" | "Female" | "Other";
  profilePhoto?: string;
  twoFactorAuthSetup?: boolean;
  governmentIdType: string;
  governmentIdNumber: string;
  idDocumentUpload: {
    front: string;
    back: string;
  };
  preferredLanguage: "English" | "Hindi";
  timeZone: string;
  countryState: string;
  adminType: string;
  specializationDomain: string;
  yearsOfExperience: number;
  highestQualification: string;
  professionalCertifications?: string[];
  professionalPortfolioOrLinkedIn: string;
  referenceContactDetails?: string;
  mentorshipType: string[];
  availabilityStatus: "Active" | "Limited" | "On-break";
  highestEducationalQualification: string;
  professionalExperienceYears: number;
  currentDesignation: string;
  industryOrAcademicDomain: string;
  specializedSkills: string[];
  researchPublications?: string[];
  patentsOrProjects?: string[];
  teachingExperienceYears?: number;
  previousMentoringExperience?: string;
  numberOfStudentsPreviouslyMentored?: number;
  preferredStudentLevel: string[];
  mentoringMethodology: string[];
  successStoriesOrTestimonials?: string;
  preferredMentoringHoursPerWeek?: number;
  timeAvailability: string;
  maximumStudentsCapacity?: number;
  preferredCommunicationMode: string[];
  responseTimeCommitment: string;
  educationalCertificates?: string[];
  professionalExperienceLetters?: string[];
  portfolioOrProjectShowcase?: string[];
}

const mentorProfileSchema = new Schema<IMentorProfile>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true }, // relation
  firstName: { type: String, required: true },
  middleName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String },
  profilePhoto: { type: String },
  twoFactorAuthSetup: { type: Boolean, default: false },
  governmentIdType: { type: String, required: true },
  governmentIdNumber: { type: String, required: true },
  idDocumentUpload: {
    front: { type: String, required: true },
    back: { type: String, required: true },
  },
  preferredLanguage: {
    type: String,
    required: true,
    enum: ["English", "Hindi"],
  },
  timeZone: { type: String, required: true },
  countryState: { type: String, required: true },
  adminType: { type: String, required: true },
  specializationDomain: { type: String, required: true },
  yearsOfExperience: { type: Number, required: true },
  highestQualification: { type: String, required: true },
  professionalCertifications: [{ type: String }],
  professionalPortfolioOrLinkedIn: { type: String },
  referenceContactDetails: { type: String },
  mentorshipType: [{ type: String, required: true }],
  availabilityStatus: {
    type: String,
    required: true,
    enum: ["Active", "Limited", "On-break"],
  },
  highestEducationalQualification: { type: String, required: true },
  professionalExperienceYears: { type: Number, required: true },
  currentDesignation: { type: String, required: true },
  industryOrAcademicDomain: { type: String, required: true },
  specializedSkills: [{ type: String }],
  researchPublications: [{ type: String }],
  patentsOrProjects: [{ type: String }],
  teachingExperienceYears: { type: Number },
  previousMentoringExperience: { type: String },
  numberOfStudentsPreviouslyMentored: { type: Number },
  preferredStudentLevel: [{ type: String, required: true }],
  mentoringMethodology: [{ type: String, required: true }],
  successStoriesOrTestimonials: { type: String },
  preferredMentoringHoursPerWeek: { type: Number },
  timeAvailability: { type: String, required: true },
  maximumStudentsCapacity: { type: Number },
  preferredCommunicationMode: [{ type: String, required: true }],
  responseTimeCommitment: { type: String, required: true },
  educationalCertificates: [{ type: String }],
  professionalExperienceLetters: [{ type: String }],
  portfolioOrProjectShowcase: [{ type: String }],
});

export default mongoose.model<IMentorProfile>(
  "MentorProfile",
  mentorProfileSchema
);
