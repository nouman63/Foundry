# Dependency scan findings

Scan date: 29 November 2026. Source: npm audit against package-lock.json.

{"info":0,"low":0,"moderate":10,"high":38,"critical":4,"total":52}

The full dependency scan currently fails at the high threshold. These are affected-package counts, not unique advisories. Backend/CLI tools are development dependencies but run during deployment, so they still matter. No automated forced downgrade was applied: npm suggests Amplify 0.10.3 for several packages, which is incompatible with this Gen 2 implementation. Resolve through compatible upstream updates and repeat the scan before deployment; do not process untrusted schemas or templates with affected generation tools. This report documents findings rather than accepting them as safe.

| Package                                       | Severity | Reported fix                                                            |
| --------------------------------------------- | -------- | ----------------------------------------------------------------------- |
| @ardatan/relay-compiler                       | high     | true                                                                    |
| @aws-amplify/ai-constructs                    | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/appsync-modelgen-plugin          | high     | false                                                                   |
| @aws-amplify/auth-construct                   | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/backend                          | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/backend-auth                     | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/backend-cli                      | high     | false                                                                   |
| @aws-amplify/backend-data                     | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/backend-deployer                 | high     | false                                                                   |
| @aws-amplify/backend-function                 | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/backend-output-schemas           | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/backend-output-storage           | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/backend-secret                   | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/backend-storage                  | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/cli-core                         | high     | false                                                                   |
| @aws-amplify/client-config                    | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/data-construct                   | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/deployed-backend-client          | high     | true                                                                    |
| @aws-amplify/form-generator                   | critical | true                                                                    |
| @aws-amplify/graphql-api-construct            | high     | true                                                                    |
| @aws-amplify/graphql-conversation-transformer | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/graphql-docs-generator           | critical | true                                                                    |
| @aws-amplify/graphql-generator                | critical | false                                                                   |
| @aws-amplify/graphql-transformer              | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/hosting                          | high     | true                                                                    |
| @aws-amplify/model-generator                  | high     | false                                                                   |
| @aws-amplify/platform-core                    | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/plugin-types                     | moderate | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @aws-amplify/sandbox                          | high     | false                                                                   |
| @aws-amplify/schema-generator                 | high     | false                                                                   |
| @aws-blocks/hosting                           | high     | false                                                                   |
| @aws-blocks/pipeline                          | high     | true                                                                    |
| @aws-cdk/toolkit-lib                          | moderate | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @graphql-codegen/core                         | high     | true                                                                    |
| @graphql-codegen/plugin-helpers               | high     | false                                                                   |
| @graphql-codegen/visitor-plugin-common        | high     | true                                                                    |
| @graphql-tools/merge                          | high     | true                                                                    |
| @graphql-tools/relay-operation-optimizer      | high     | true                                                                    |
| @graphql-tools/schema                         | high     | true                                                                    |
| @graphql-tools/utils                          | high     | false                                                                   |
| @opentelemetry/core                           | moderate | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| @opentelemetry/resources                      | moderate | true                                                                    |
| @opentelemetry/sdk-trace-base                 | moderate | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| archiver                                      | moderate | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| archiver-utils                                | moderate | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| glob                                          | moderate | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| handlebars                                    | critical | true                                                                    |
| immutable                                     | high     | true                                                                    |
| lodash                                        | high     | false                                                                   |
| minimatch                                     | moderate | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |
| zip-stream                                    | moderate | true                                                                    |
| zod                                           | high     | {"name":"@aws-amplify/backend","version":"0.10.3","isSemVerMajor":true} |

## Direct advisories

- [GraphQL Tools has prototype pollution in well-established utility function `mergeDeep`](https://github.com/advisories/GHSA-7mx3-vvmw-hjmv) — high; affected package: @graphql-tools/utils.
- [OpenTelemetry Core: Unbounded memory allocation in W3C Baggage propagation](https://github.com/advisories/GHSA-8988-4f7v-96qf) — moderate; affected package: @opentelemetry/core.
- [Glob: AbortSignal cancellation bypass allows post-timeout filesystem traversal](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) — moderate; affected package: glob.
- [Handlebars: JavaScript Injection via Unsafe Inline Embedding of Precompiled Templates](https://github.com/advisories/GHSA-xw65-4hp5-5hc7) — moderate; affected package: handlebars.
- [Handlebars: JavaScript Injection via AST Type Confusion in compile (bypass of CVE-2026-33937)](https://github.com/advisories/GHSA-8r5x-fm3f-whwj) — critical; affected package: handlebars.
- [Handlebars: JavaScript Injection via Own Property Check Bypass](https://github.com/advisories/GHSA-p8wg-vrv2-v86f) — critical; affected package: handlebars.
- [Immutable is vulnerable to Prototype Pollution](https://github.com/advisories/GHSA-wf6x-7x77-mvgw) — high; affected package: immutable.
- [Immutable: Hash-collision algorithmic complexity denial of service in Immutable.Map/Set](https://github.com/advisories/GHSA-xvcm-6775-5m9r) — high; affected package: immutable.
- [Immutable.js `List` 32-bit trie overflow → unrecoverable DoS](https://github.com/advisories/GHSA-v56q-mh7h-f735) — high; affected package: immutable.
- [lodash vulnerable to Code Injection via `_.template` imports key names](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) — high; affected package: lodash.
- [lodash vulnerable to prototype pollution via array-path bypass in `_.unset`, `_.omit`, and `_.pullAt](https://github.com/advisories/GHSA-f23m-r3pf-42rh) — moderate; affected package: lodash.
- [minimatch has potential denial of service via globparts amplification](https://github.com/advisories/GHSA-g3hv-75wg-m249) — moderate; affected package: minimatch.
- [Zod can exhaust memory while validating oversized constrained collections](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) — high; affected package: zod.
