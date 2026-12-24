# AI Connect Support Lab

An independent, AI-assisted prototype for a Support Specialist portfolio. It turns five common support scenarios into a troubleshooting checklist and a redacted, copyable engineering handoff. It does not imply access to any real customer, TensorPass's internal systems or an employer endorsement.

## Run
Use any static server, for example:
```sh
python3 -m http.server 8000
```
Open http://localhost:8000. The main workflow needs no packages, sign-in or service.

Run automated logic tests with:
```sh
node --test tests.mjs
```

## AI Connect integration
The optional help chat follows the SDK's documented Web Components integration. The page loads the official @tensorpass/aiconnect-elements 0.1.27 script only when a deliberate opt-in supplies a valid public TensorPass site key for that deployment. Obtain a site key from the official dashboard if you own the site. Do not enter an AI provider API key. Guest free answers are disabled and no MCP endpoint is invented. The user may choose an eligible account in the widget. Generic questions only; external AI responses and account entitlements depend on the SDK, site key and chosen account.

The support checklist uses synthetic scenarios. It stores no data, includes no tracking code, and generates a blank report template rather than collecting real incident notes. This is separate from any third-party AI chat behavior.

## Verification and limitations
- Five logic tests passed using Node's built-in test runner. A simulated DOM smoke test using LinkeDOM also passed: the five scenario buttons render, switch checklists, update the handoff, and leave the SDK unloaded before opt-in. To rerun: `npm install --no-save linkedom`, then `node test-dom.mjs`. This is not a full browser or live inference test.
- A mobile browser smoke test is supplied in `test-browser.cjs`; it could not run in the available environment because Chromium was missing. Install Playwright and Chromium to run it locally.
- Optional chat markup follows the public SDK README. No TensorPass site key, wallet, provider account or real customer information was used during development; live SDK inference is not verified.
- The project is not an official support tool. Review current product documentation before giving real customer advice.

## Sources
- [AI Connect SDK README](https://github.com/tensorpass/aiconnect)
- [TensorPass help](https://tensorpass.app/help)
- [Developer docs](https://tensorpass.app/docs)
