import { gql } from "apollo-server-express";

const roleTypeDefs = gql`
  type Role {
    id: ID!
    name: String!
    description: String
    permissions: [String]
  }

  type RoleResponse {
    status: Int!
    message: String
    error: String
    data: Role
  }

  type RoleListResponse {
    status: Int!
    message: String
    error: String
    data: [Role]
  }

  extend type Query {
    roles: RoleListResponse
    role(id: ID!): RoleResponse
  }

  extend type Mutation {
    createRole(
      name: String!
      description: String
      permissions: [String]
    ): RoleResponse

    updateRole(
      id: ID!
      name: String
      description: String
      permissions: [String]
    ): RoleResponse

    deleteRole(id: ID!): RoleResponse
  }
`;

export default roleTypeDefs;
