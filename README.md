# Foundry

Campus lost-and-found app with a browser-local demo and an AWS Amplify Gen 2 backend.

Run npm ci, then npm run dev. Open the displayed localhost address. Use npm run build for deployment output.

See docs/AWS-SETUP.md for accounts, secrets, sandbox setup, Amplify deployment, acceptance tests, and limitations.

Architecture: browser -> Cognito Google sign-in; browser -> Cognito-protected AppSync -> DynamoDB listings; browser -> Cognito-protected API Gateway REST -> Lambda -> signed S3 upload/view; Lambda -> CloudWatch. GitHub Actions checks code and Amplify deploys main.

No AWS resources have been deployed yet. Never commit credentials. Public amplify_outputs.json contains configuration, not Google client secrets.

Local checks and production build pass. Dependency scan findings are recorded in docs/DEPENDENCY-FINDINGS.md. Cloud deployment has not been tested.
