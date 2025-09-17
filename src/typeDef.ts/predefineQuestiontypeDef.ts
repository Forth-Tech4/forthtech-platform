import { gql } from "apollo-server-express";

const predefinedQuestionTypeDefs = gql`
  type PredefinedQuestion {
    id: ID!
    questionText: String!
  }

  type PredefinedQuestionResponse {
    status: Int!
    message: String
    error: String
    data: PredefinedQuestion
  }

  type PredefinedQuestionListResponse {
    status: Int!
    message: String
    error: String
    data: [PredefinedQuestion]
  }

  extend type Query {
    predefinedQuestions: PredefinedQuestionListResponse
    predefinedQuestion(id: ID!): PredefinedQuestionResponse
  }

  extend type Mutation {
    createPredefinedQuestion(questionText: String!): PredefinedQuestionResponse
    updatePredefinedQuestion(id: ID!, questionText: String!): PredefinedQuestionResponse
    deletePredefinedQuestion(id: ID!): PredefinedQuestionResponse
  }
`;

export default predefinedQuestionTypeDefs;
