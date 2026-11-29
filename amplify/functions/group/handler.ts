import {
  CognitoIdentityProviderClient,
  AdminAddUserToGroupCommand,
} from "@aws-sdk/client-cognito-identity-provider";
const client = new CognitoIdentityProviderClient({});
export const handler = async (event: any) => {
  await client.send(
    new AdminAddUserToGroupCommand({
      UserPoolId: event.userPoolId,
      Username: event.userName,
      GroupName: "Users",
    }),
  );
  if (event.triggerSource.startsWith("TokenGeneration_")) {
    const groups = new Set<string>(
      event.request.groupConfiguration?.groupsToOverride ?? [],
    );
    groups.add("Users");
    event.response.claimsOverrideDetails = {
      groupOverrideDetails: {
        ...event.request.groupConfiguration,
        groupsToOverride: [...groups],
      },
    };
  }
  console.info("Default group assignment completed");
  return event;
};
