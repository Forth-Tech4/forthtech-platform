import { gql } from "apollo-server-express";

const authTypeDefs = gql`
  type User {
    id: ID!
    firstName: String!
    middleName: String
    lastName: String!
    email: String
    mobileNumber: String!
    dob: String
    role: String!
  }

  type Tokens {
    accessToken: String!
    refreshToken: String!
    expiresAt: String!
  }

  type AuthResponse {
    status: Int!
    message: String
    error: String
    data: User
    tokens: Tokens
  }

  input RegisterInput {
    firstName: String!
    middleName: String
    lastName: String!
    email: String
    mobileNumber: String!
    password: String!
    dob: String!
    role: String!
    securityQuestionId: ID!
    securityAnswer: String!
    guardianName: String
    guardianEmail: String
    guardianContactNumber: String
  }

  input LoginInput {
    email: String!
    password: String!
  }

  extend type Mutation {
    registerUser(input: RegisterInput!): AuthResponse
    loginUser(input: LoginInput!): AuthResponse
  }
`;

export default authTypeDefs;
