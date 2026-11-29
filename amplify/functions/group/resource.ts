import { defineFunction } from "@aws-amplify/backend";
export const postConfirmation = defineFunction({
  name: "post-confirmation",
  entry: "./handler.ts",
  resourceGroupName: "auth",
});
export const preTokenGeneration = defineFunction({
  name: "default-group-on-sign-in",
  entry: "./handler.ts",
  resourceGroupName: "auth",
});
