import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "user" model, go to https://new-feature.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "DataModel-AppAuth-User",
  fields: {
    email: {
      type: "email",
      validations: { required: true, unique: true },
      storageKey: "8h6N04F8TAgX",
    },
    emailVerificationToken: {
      type: "string",
      storageKey: "Dis6a0D_Ekb7",
    },
    emailVerificationTokenExpiration: {
      type: "dateTime",
      includeTime: true,
      storageKey: "wJ0DUtmkixLd",
    },
    emailVerified: {
      type: "boolean",
      default: false,
      storageKey: "9CnIDk0NTG5R",
    },
    firstName: { type: "string", storageKey: "pUfDGXJGSqRL" },
    googleImageUrl: { type: "url", storageKey: "aPCOYKmdzs4d" },
    googleProfileId: { type: "string", storageKey: "ziqhDW36BVNx" },
    lastName: { type: "string", storageKey: "BHlwl-dqVLHU" },
    lastSignedIn: {
      type: "dateTime",
      includeTime: true,
      storageKey: "7-W_Spk2GXiV",
    },
    password: {
      type: "password",
      validations: { strongPassword: true },
      storageKey: "2UOALVlUbnaC",
    },
    profilePicture: {
      type: "file",
      allowPublicAccess: true,
      storageKey: "9PmwLLDIkZEs",
    },
    resetPasswordToken: {
      type: "string",
      storageKey: "u5zeAbXlXxhj",
    },
    resetPasswordTokenExpiration: {
      type: "dateTime",
      includeTime: true,
      storageKey: "uYw1PK-On-Y5",
    },
    roles: {
      type: "roleList",
      default: ["unauthenticated"],
      storageKey: "eL6Zmd2L57xd",
    },
  },
};
