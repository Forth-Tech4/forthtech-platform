import bcrypt from "bcryptjs";
import User from "../models/user";
import { successResponse, errorResponse } from "../utils/reponsehandler";
import Student from "../models/studentProfile";
import Role from "../models/role";
import securityQuestion from "../models/securityQuestion";
import predefineQuestion from "../models/predefineQuestion";
import jwt, { SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const authResolver = {
  Mutation: {
    registerUser: async (_: any, { input }: any) => {
      try {
        let {
          firstName,
          middleName,
          lastName,
          email,
          mobileNumber,
          password,
          dob,
          role,
          securityQuestionId,
          securityAnswer,
          guardianName,
          guardianEmail,
          guardianContactNumber,
        } = input;
        const roleData = await Role.findById(role);
        console.log("roledatata...",roleData)
        if (!roleData) {
          return errorResponse("nvalid roleId", undefined, 409);
        }

        // ✅ Validate predefined security question
        const predefinedQ = await predefineQuestion.findById(securityQuestionId);
        if (!predefinedQ) {
          return errorResponse("Invalid securityQuestionId", undefined, 400);
        }

        // Age check
        const birthDate = new Date(dob);
        const today = new Date();
        const age =
          today.getFullYear() -
          birthDate.getFullYear() -
          (today <
          new Date(
            today.getFullYear(),
            birthDate.getMonth(),
            birthDate.getDate()
          )
            ? 1
            : 0);

        if (roleData.name.toLowerCase()=== "student" && age < 18) {
          if (!guardianName || !guardianEmail || !guardianContactNumber) {
            return errorResponse(
              "Guardian details required for students under 18",
              undefined,
              400
            );
          }
          email=guardianEmail
          
        }
        // Check if user already exists
        const exists = await User.findOne({ email });
        if (exists) {
          return errorResponse("Email already registered", undefined, 409);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create User
        const user = await User.create({
          firstName,
          middleName,
          lastName,
          email,
          mobileNumber,
          password: hashedPassword,
          role, // link to role collection if you have it
          dob,
        });
        // Save security question separately
        await securityQuestion.create({
          userId: user._id,
          question: securityQuestionId,
          answer: securityAnswer,
        });

        // If student, also insert guardian info in Student profile
        if (roleData.name.toLowerCase()=== "student") {
          await Student.create({
            userId: user._id,
            parentGuardianName: guardianName || null,
            guardianEmail: guardianEmail || null,
            guardianContactNumber: guardianContactNumber || null,
          });
        }

        return successResponse(user, "User registered successfully", 200);
      } catch (err) {
        return errorResponse("Failed to register user", err, 500);
      }
    },
        // ✅ New Login
    loginUser: async (_: any, { input }: any) => {
      try {
        const { email, password } = input;

        // Check if user exists
        const user:any = await User.findOne({ email }).populate("role");
        if (!user) {
          return errorResponse("Invalid email or password", undefined, 401);
        }

        // Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return errorResponse("Invalid email or password", undefined, 401);
        }


const accessToken = jwt.sign(
  { id: user._id, role: user.role?.name },
  process.env.JWT_SECRET!,
  { expiresIn: process.env.ACCESS_TOKEN_EXPIRES || "1d" } as SignOptions
);

const refreshToken = jwt.sign(
  { id: user._id },
  process.env.REFRESH_SECRET!,
  { expiresIn: process.env.REFRESH_TOKEN_EXPIRES || "7d" } as SignOptions
);

        // Calculate expiration time
        const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

        // Format response user data
        const userData = {
          id: user._id,
          firstName: user.firstName,
          middleName: user.middleName,
          lastName: user.lastName,
          email: user.email,
          mobileNumber: user.mobileNumber,
          dob: user.dob,
          role: user.role?.name || "Unknown",
        };

        return {
          status: 200,
          message: "Login successful",
          error: null,
          data: userData,
          tokens: {
            accessToken,
            refreshToken,
            expiresAt,
          },
        };
      } catch (err) {
        return errorResponse("Failed to login", err, 500);
      }
    },

  },
};
