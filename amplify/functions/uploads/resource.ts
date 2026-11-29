import { defineFunction } from "@aws-amplify/backend";
export const uploads = defineFunction({
  name: "photo-upload",
  entry: "./handler.ts",
  timeoutSeconds: 15,
});
