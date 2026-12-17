# Attribution example

The demo passes a synthetic URL to a pure function. It accepts HTTP and HTTPS links, reads the first value for each supported UTM field and returns trimmed strings or null. It makes no requests and stores no data.

For a CRM integration, document field mappings, consent requirements, duplicate handling, failure recovery and which system owns each field. Keep tokens server-side.

![Landing URL through an allowlist to source and campaign](../assets/architecture.png)

Use `attribution(link)` from src/attribution.mjs. The result has source and campaign properties. Invalid URLs and unsupported schemes throw TypeError. Values are untrusted text. Escape them at output.
