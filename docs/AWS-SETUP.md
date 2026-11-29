# AWS setup and deployment

This repository contains an Amplify Gen 2 backend. No AWS resources are created by npm ci or npm run build.

## Local development

Use Node 22 or later. Run npm ci, then npm run dev. Without amplify_outputs.json the app uses browser-local demonstration data. Do not open index.html directly now that the app uses modules and dependencies.

## Required account setup

1. Configure AWS CLI access using your own AWS identity. Never commit access keys.
2. Create a Google Cloud OAuth web application. Configure its consent screen and test users. Keep the client secret in Amplify secrets, not source files.
3. Set sandbox secrets: npx ampx sandbox secret set GOOGLE_CLIENT_ID, then npx ampx sandbox secret set GOOGLE_CLIENT_SECRET. These commands prompt for values.
4. Run npx ampx sandbox. This provisions Cognito, AppSync/DynamoDB, S3, the protected REST API, Lambda functions, and CloudWatch resources. Review resource usage and account limits first.
5. Configure Google's authorized redirect URI using the deployed Cognito domain plus /oauth2/idpresponse. Frontend localhost callback is http://localhost:5173/.
6. Restart npm run dev after outputs are generated; build copies outputs into public. Confirm the app displays Google sign-in.

## GitHub and Amplify

1. Push the repository to https://github.com/nouman63/Foundry.
2. Connect that repository and main branch in AWS Amplify, using the Gen 2 workflow. Amplify requires a backend deployment service role.
3. Configure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET as backend secrets for the deployed branch. Sandbox secrets do not automatically transfer to hosting.
4. Set APP_URL to the exact Amplify HTTPS URL with a trailing slash, then redeploy. The backend uses this for callbacks, logout, API CORS, and S3 CORS.
5. Confirm both the local and hosted Google callback flows. Do not place Google secrets in frontend environment variables.

## Acceptance tests before submission

- A new Google user enters Users. Post Confirmation exists for native confirmation; Pre Token Generation also assigns Users because federation does not run Post Confirmation.
- Two signed-in users can read the same listings and photos.
- User B cannot update User A's listing through GraphQL; Admins can.
- Unauthenticated REST and GraphQL requests fail.
- Uploads larger than 2 MB or unsupported MIME types fail. File MIME declarations are not content inspection; add image decoding/validation before accepting untrusted production uploads.
- Resolving hides the listing from the board.
- CloudWatch photo Lambda invocation/error metrics and logs appear.
- GitHub checks run on push and PR; inspect all five required scan categories. npm audit includes backend and development dependencies. Document justified findings rather than silently disabling scans.
- Check CodeQL availability for your repository visibility/account. Gitleaks organization repositories may require a license.
- A push to main triggers Amplify deployment.

## Known limits

The cloud source is prepared but not deployed or tested against AWS. Browser testing is pending. Photo links expire after five minutes; refresh the page to renew them. Failed listing creation after uploading can leave an orphan photo; plan cleanup before production. Authenticated users can view all campus photos by design. No public contact details are collected. Logs omit tokens and uploaded content.

## Local verification status

Verified on 29 November 2026: clean lockfile-based installation, ESLint, Prettier check, backend TypeScript validation, all four listing validation tests, and production build passed. Dependency scanning reports 52 affected packages; see DEPENDENCY-FINDINGS.md. The dependency CI job intentionally remains failing at the high threshold. Google sign-in, cloud authorization, AWS deployment, and monitoring still require the live acceptance tests above. No cloud resources have been created and nothing has been pushed to GitHub.
