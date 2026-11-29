import { defineBackend } from "@aws-amplify/backend";
import { auth } from "./auth/resource";
import { data } from "./data/resource";
import { storage } from "./storage/resource";
import { uploads } from "./functions/uploads/resource";
import {
  postConfirmation,
  preTokenGeneration,
} from "./functions/group/resource";
import {
  RestApi,
  CognitoUserPoolsAuthorizer,
  LambdaIntegration,
  AuthorizationType,
  Cors,
} from "aws-cdk-lib/aws-apigateway";

import { Dashboard, GraphWidget, Alarm } from "aws-cdk-lib/aws-cloudwatch";
const backend = defineBackend({
  auth,
  data,
  storage,
  uploads,
  postConfirmation,
  preTokenGeneration,
});
const origin = process.env.APP_URL
  ? new URL(process.env.APP_URL).origin
  : "http://localhost:5173";
const bucket = backend.storage.resources.bucket;
backend.storage.resources.cfnResources.cfnBucket.corsConfiguration = {
  corsRules: [
    {
      allowedOrigins: [origin],
      allowedMethods: ["GET", "POST"],
      allowedHeaders: ["*"],
      maxAge: 300,
    },
  ],
};
bucket.grantReadWrite(backend.uploads.resources.lambda);
backend.uploads.addEnvironment("BUCKET_NAME", bucket.bucketName);
backend.uploads.addEnvironment("APP_ORIGIN", origin);
const stack = backend.createStack("rest-api");
const api = new RestApi(stack, "PhotosApi", {
  defaultCorsPreflightOptions: {
    allowOrigins: [origin],
    allowMethods: ["POST", "OPTIONS"],
    allowHeaders: [...Cors.DEFAULT_HEADERS],
  },
});
const authorizer = new CognitoUserPoolsAuthorizer(stack, "Cognito", {
  cognitoUserPools: [backend.auth.resources.userPool],
});
const photos = api.root.addResource("photos");
for (const route of ["upload", "view"])
  photos
    .addResource(route)
    .addMethod(
      "POST",
      new LambdaIntegration(backend.uploads.resources.lambda),
      { authorizer, authorizationType: AuthorizationType.COGNITO },
    );
backend.addOutput({ custom: { photosApiUrl: api.url } });
const monitor = backend.createStack("monitoring");
new Dashboard(monitor, "Dashboard", {
  dashboardName: `foundry-${stack.stackName}`.slice(0, 255),
  widgets: [
    [
      new GraphWidget({
        title: "Photo API invocations and errors",
        left: [backend.uploads.resources.lambda.metricInvocations()],
        right: [backend.uploads.resources.lambda.metricErrors()],
      }),
    ],
  ],
});
new Alarm(monitor, "UploadErrors", {
  metric: backend.uploads.resources.lambda.metricErrors(),
  threshold: 1,
  evaluationPeriods: 1,
});
