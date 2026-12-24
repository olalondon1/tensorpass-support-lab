export const cases = {
  connection: {
    label: "Wallet not detected or chat won't connect",
    summary: "Separate wallet availability from the website integration.",
    steps: ["Check whether the extension or TensorPass app is installed and enabled.", "If an extension update just occurred, reload the affected page once.", "Inspect the page in a supported browser and note whether the connect prompt appears.", "If you maintain the site, verify the public site key matches the deployment domain; avoid exposing provider keys."],
    escalate: "Escalate with browser/OS, extension or app version, site origin (no query string), exact displayed error and steps to reproduce."
  },
  account: {
    label: "Provider sign-in or plan problem",
    summary: "Determine whether the provider account is connected and can answer directly.",
    steps: ["Open AI Wallet and check the selected account's displayed status.", "Try signing in through the provider window offered by the wallet; never send a password or recovery words to support.", "Check the provider status page and entitlement or usage limit.", "If the account is signed out, reconnect it; if a limit applies, wait for reset or choose another entitled account."],
    escalate: "Record provider, visible failure code, time zone and a redacted screenshot; never include tokens or codes."
  },
  quota: {
    label: "Free answers exhausted or unavailable",
    summary: "Distinguish guest credits from a signed-in plan or provider limit.",
    steps: ["Record the exact visible message, not just 'AI unavailable'.", "Confirm whether the visitor is signed in and whether the site has a site key.", "The SDK documents three guest answers per site in 24 hours and five weekly across sites for signed-in TensorPass free accounts.", "For free_used, free_busy or free_refused, follow the sign-in invitation; free_week_used instead points to plans. Do not promise additional free answers."],
    escalate: "Report failure code, signed-in status (not email), approximate count, time zone and website origin."
  },
  mcp: {
    label: "Chat answers but site tools fail",
    summary: "Isolate the website's MCP endpoint from wallet and inference.",
    steps: ["Try a plain question that does not need any site tool.", "Check the browser Network panel for the MCP request and capture status or browser error without credentials.", "Verify that the configured MCP URL is reachable via HTTPS and that the endpoint accepts the deployed origin as intended.", "Check DNS, TLS and server logs; record a redacted request ID when available. Do not disable browser security or open CORS indiscriminately."],
    escalate: "Include site origin, affected tool name, error or HTTP status, minimal reproduction, timestamp and sanitized request ID."
  },
  privacy: {
    label: "Concern about credentials or private information",
    summary: "Avoid gathering sensitive material while troubleshooting.",
    steps: ["Ask whether the concern relates to the wallet, web account or free answers; these flows differ.", "Never ask someone to share recovery words, API keys, session cookies, passwords or verification codes.", "Use only synthetic examples in screenshots or demos.", "For a suspected vulnerability, use TensorPass's private security contact, not a public GitHub issue."],
    escalate: "Direct security concerns privately to security@tensorpass.app with a redacted description."
  }
};
export function triage(id) {
  if (!Object.hasOwn(cases, id)) throw new Error("Choose a supported scenario.");
  return cases[id];
}
export function report(id) {
  const c = triage(id);
  // This project only produces a template. Free-text notes are deliberately not copied.
  return [
    "AI Connect support handoff",
    "Scenario: " + c.label,
    "Environment: [browser / OS / app version]",
    "Site origin: [scheme + hostname only]",
    "Expected: [what should happen]",
    "Observed: [redacted error / code]",
    "Reproduction: [minimal steps, synthetic data]",
    "Checks attempted: [record outcomes]",
    "Timestamp and timezone: [fill in]",
    "Next step: " + c.escalate,
    "Privacy: Remove credentials, query strings, personal data and private customer content before sharing."
  ].join("\n");
}
