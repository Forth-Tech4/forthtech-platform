import { successResponse, errorResponse } from "../utils/reponsehandler";
import { withAuth } from "../middleware/auth";
import PredefinedQuestion from "../models/predefineQuestion";
export const predefinedQuestionResolver = {
  Query: {
    predefinedQuestions: async () => {
      try {
        const questions = await PredefinedQuestion.find().lean();
        if (!questions || questions.length === 0) {
          return errorResponse("No predefined questions found", undefined, 404);
        }
        const mapped = questions.map((q) => ({
          ...q,
          id: q._id.toString(),
        }));
        return successResponse(mapped, "Predefined questions fetched successfully", 200);
      } catch (err) {
        return errorResponse("Internal server error", err, 500);
      }
    },

    predefinedQuestion: async (_: any, { id }: { id: string }) => {
      try {
        const question = await PredefinedQuestion.findById(id).lean();
        if (!question) {
          return errorResponse("Predefined question not found", undefined, 404);
        }
        return successResponse(
          { ...question, id: question._id.toString() },
          "Predefined question fetched successfully",
          200
        );
      } catch (err) {
        return errorResponse("Internal server error", err, 500);
      }
    },
  },

  Mutation: {
    createPredefinedQuestion: withAuth(async (_: any, { questionText }: any) => {
      try {
        if (!questionText) {
          return errorResponse("Question text is required", undefined, 409);
        }
        const exists = await PredefinedQuestion.findOne({ questionText });
        if (exists) {
          return errorResponse("Question already exists", undefined, 409);
        }

        const question = await PredefinedQuestion.create({ questionText });
        return successResponse(question, "Predefined question created successfully", 200);
      } catch (err) {
        return errorResponse("Failed to create predefined question", err, 500);
      }
    }),

    updatePredefinedQuestion: withAuth(async (_: any, { id, questionText }: any) => {
      try {
        const exists = await PredefinedQuestion.findOne({ questionText, _id: { $ne: id } });
        if (exists) {
          return errorResponse("Question with this text already exists", undefined, 409);
        }

        const question = await PredefinedQuestion.findByIdAndUpdate(
          id,
          { questionText },
          { new: true }
        );

        if (!question) {
          return errorResponse("Predefined question not found", undefined, 404);
        }

        return successResponse(question, "Predefined question updated successfully", 200);
      } catch (err) {
        return errorResponse("Failed to update predefined question", err, 500);
      }
    }),

    deletePredefinedQuestion: withAuth(async (_: any, { id }: any) => {
      try {
        const question = await PredefinedQuestion.findByIdAndDelete(id);
        if (!question) {
          return errorResponse("Predefined question not found", undefined, 404);
        }
        return successResponse(question, "Predefined question deleted successfully", 200);
      } catch (err) {
        return errorResponse("Failed to delete predefined question", err, 500);
      }
    }),
  },
};
