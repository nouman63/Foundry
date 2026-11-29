# Architecture

```mermaid
flowchart TD
  User[Campus user] --> Web[Amplify hosted web app]
  GitHub[GitHub main] --> Checks[GitHub Actions: five checks]
  GitHub --> Web
  Web --> Cognito[Cognito: Google, Users, Admins]
  Cognito --> Group[Post Confirmation / Pre Token Lambda]
  Web --> GraphQL[AppSync: Cognito authenticated GraphQL]
  GraphQL --> DB[DynamoDB: owner and admin authorization]
  Web --> REST[API Gateway: Cognito protected REST]
  REST --> Upload[Photo Lambda]
  Upload --> S3[Private S3: short-lived signed URLs]
  Web --> S3
  Upload --> Logs[CloudWatch logs, dashboard, error alarm]
```

CI and Amplify builds are independent. Configure GitHub branch protection if checks must gate main merges; an Amplify build is not automatically gated on a separate workflow result.
