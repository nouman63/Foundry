import { a, defineData, type ClientSchema } from "@aws-amplify/backend";
const schema = a.schema({
  Listing: a
    .model({
      owner: a.string(),
      title: a.string().required(),
      type: a.enum(["Lost", "Found"]),
      category: a.string().required(),
      location: a.string().required(),
      description: a.string().required(),
      imageKey: a.string().required(),
      resolved: a.boolean().default(false),
    })
    .authorization((allow) => [
      allow.owner(),
      allow.authenticated().to(["read"]),
      allow.groups(["Admins"]),
    ]),
});
export type Schema = ClientSchema<typeof schema>;
export const data = defineData({
  schema,
  authorizationModes: { defaultAuthorizationMode: "userPool" },
});
