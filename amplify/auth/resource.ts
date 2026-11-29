import { defineAuth, secret } from "@aws-amplify/backend";
import {
  postConfirmation,
  preTokenGeneration,
} from "../functions/group/resource";
export const auth = defineAuth({
  loginWith: {
    email: true,
    externalProviders: {
      google: {
        clientId: secret("GOOGLE_CLIENT_ID"),
        clientSecret: secret("GOOGLE_CLIENT_SECRET"),
        scopes: ["openid", "email", "profile"],
        attributeMapping: {
          email: "email",
          givenName: "given_name",
          familyName: "family_name",
        },
      },
      callbackUrls: [
        "http://localhost:5173/",
        ...(process.env.APP_URL ? [process.env.APP_URL] : []),
      ],
      logoutUrls: [
        "http://localhost:5173/",
        ...(process.env.APP_URL ? [process.env.APP_URL] : []),
      ],
    },
  },
  groups: ["Users", "Admins"],
  triggers: { postConfirmation, preTokenGeneration },
  access: (allow) => [
    allow.resource(postConfirmation).to(["addUserToGroup"]),
    allow.resource(preTokenGeneration).to(["addUserToGroup"]),
  ],
});
