/**
 * @haris-standard/sdk
 *
 * TypeScript SDK for HARIS, the Healthcare Agent Registration and Interface
 * System. Import the client to build an agent that uses a HARIS service, or the
 * server helpers to make your own service HARIS-compliant.
 */

export * from "./types.js";
export * from "./errors.js";
export { HarisClient } from "./client.js";
export type {
  HarisClientOptions,
  DiscoveryResult,
  FetchLike,
} from "./client.js";
export {
  buildProtectedResourceMetadata,
  buildAuthorizationServerMetadata,
  renderAuthMd,
  verifyIdJag,
  mintAccessToken,
  inputsDigest,
  issueReceipt,
  verifyReceiptSignature,
} from "./server.js";
export type {
  ServiceConfig,
  VerifyIdJagOptions,
  VerifiedAssertion,
  MintTokenParams,
  IssueReceiptParams,
} from "./server.js";
