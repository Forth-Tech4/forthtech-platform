import { successResponse, errorResponse } from "../utils/reponsehandler";
import Role from "../models/role";
import { withAuth } from "../middleware/auth";

export const roleResolver = {
  Query: {
    roles: async () => {
      try {
        const roles = await Role.find().lean();
        if (!roles || roles.length === 0) {
          return errorResponse("No roles found", undefined, 404);
        }
        const mapped = roles.map((r) => ({
          ...r,
          id: r._id.toString(),
        }));
        return successResponse(mapped, "Roles fetched successfully", 200);
      } catch (err) {
        return errorResponse("Internal server error", err, 500);
      }
    },

    role: async (_: any, { id }: { id: string }) => {
      try {
        const role = await Role.findById(id).lean();
        if (!role) {
          return errorResponse("Role not found", undefined, 404);
        }
        return successResponse(
          { ...role, id: role._id.toString() },
          "Role fetched successfully",
          200
        );
      } catch (err) {
        return errorResponse("Internal server error", err, 500);
      }
    },
  },

  Mutation: {
    createRole: withAuth(async (_: any, { name, description, permissions }: any) => {
      try {
        if (!name) {
          return errorResponse("Role name is required", undefined, 409);
        }
        const exists = await Role.findOne({ name });
        if (exists) {
          return errorResponse("Role already exists", undefined, 409);
        }

        const role = await Role.create({ name, description, permissions });
        return successResponse(role, "Role created successfully", 200);
      } catch (err) {
        return errorResponse("Failed to create role", err, 500);
      }
    }),

    updateRole: withAuth(async (_: any, { id, name, description, permissions }: any) => {
      try {
        if (name) {
          const exists = await Role.findOne({ name, _id: { $ne: id } });
          if (exists) {
            return errorResponse("Role with this name already exists", undefined, 409);
          }
        }

        const role = await Role.findByIdAndUpdate(
          id,
          { name, description, permissions },
          { new: true }
        );

        if (!role) {
          return errorResponse("Role not found", undefined, 404);
        }

        return successResponse(role, "Role updated successfully", 200);
      } catch (err) {
        return errorResponse("Failed to update role", err, 500);
      }
    }),

    deleteRole: withAuth(async (_: any, { id }: any) => {
      try {
        const role = await Role.findByIdAndDelete(id);
        if (!role) {
          return errorResponse("Role not found", undefined, 404);
        }
        return successResponse(role, "Role deleted successfully", 200);
      } catch (err) {
        return errorResponse("Failed to delete role", err, 500);
      }
    }),
  },
};
