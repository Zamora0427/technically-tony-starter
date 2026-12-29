# Technically Tony — Automation & Integration Starter

Which campaign sent a visitor? Extract two UTM values from a landing URL without storing the URL, identifiers or unrelated fields. This runnable example is a starting point for a CRM adapter, not a tracking service.

## Reusable playbook: start a safe marketing integration

**Use this when:** A business needs an attribution, CRM or workflow adapter and wants a small reproducible starting point rather than rebuilding the same repository structure each time.

The starter implements a narrow, offline UTM extractor. Reuse the repository initialization, configuration, test and security structure for other adapters; the example is not a live tracking or CRM service.

### Implementation worksheet

| Input | Example starting point |
| --- | --- |
| Trigger | A landing-page form submission |
| Minimal payload | Allowlisted campaign/source, agreed contact ID if required |
| Destination | Approved CRM fields or reporting pipeline |
| Configuration | Mapping rules, supported platforms, secret-store references |
| Quality | Valid/invalid values, duplicates, missing fields, redacted logs |
| Permissions | Read/write scopes, test environment, owner-approved release |

### Implementation workflow

1. Make a separate copy of the starter. Configure metadata via [examples/project.json](examples/project.json) and run the initialization command once.
2. Define the business input/output contract and minimize retained data. Inspect existing adapter and tests before adding code.
3. Implement a pure transformation first, then an authorized provider adapter if needed. Separate configuration and secrets from source.
4. Test offline fixtures and failure handling. Verify actual provider schemas, authentication, rate limits and sandbox behavior before live connection.
5. Document setup, safe logs, monitoring and rollback. Keep deployment disabled until acceptance.

### Sample implementation prompt

Copy this text with the starter into a coding assistant; the starter itself does not require an AI API.

```text
Build a reusable marketing automation adapter for [business problem].
The source is [system/event] and destination is [CRM or reporting
system]. Use this starter as the repository template.

Begin in planning mode. Define the minimal input and output schema,
field mapping, validation, identity and error-handling rules. Confirm
actual provider capabilities with official documentation. Prefer an
offline pure transformation and synthetic fixtures before adding
any integrations. Minimize collected data and never store credentials
in the repository. If attribution is needed, allowlist only approved
campaign fields and do not retain the whole landing URL.

Implement the adapter in a separate copy with documented configuration,
automated tests, sanitized logs and a repeatable local command.
Test malformed inputs, unknown values, duplicates, transient API
errors and safe recovery where applicable. Provide clear setup,
monitoring, deployment and rollback steps. Do not connect to live
systems or enable sending without my explicit approval.
```

### Acceptance checklist

- A new user can run the example locally without credentials.
- Only approved mapped fields are retained; no unexpected tracking.
- Tests cover failure cases and repeatability.
- Configuration, required permissions and deployment boundaries are clear.
- Live connectivity is independently tested before activation.

## Try it offline

Choose **Use this template → Create a new repository**, or download the ZIP. In the repository root with Node.js 22 or 24, run

```sh
node demo.mjs
node --test
```

Expect `{ source: 'newsletter', campaign: 'spring' }`. No sign-in, tracking, API keys or package installation required to run the files.

![Synthetic terminal example](assets/screenshots/demo.png)

## Start an implementation

Edit [examples/project.json](examples/project.json) in your copy. Run `node init.mjs examples/project.json` once. It preserves the starter guide, generates your README and repository metadata and refuses to replace previously initialized files. Select a license for your additions separately. Replace sample graphics before distributing your copy.

[Installation](docs/installation.md) · [Configuration](docs/configuration.md) · [Architecture and API](docs/architecture.md) · [Troubleshooting](docs/troubleshooting.md) · [Roadmap](docs/roadmap.md)

## Maintain it

[Contributing](CONTRIBUTING.md) · [Conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Release checklist](docs/release.md) · [Changelog](CHANGELOG.md) · [License and brand terms](LICENSE)

Need help connecting attribution to a CRM? [Work with Zamora Marketing](https://zamoramarketing.com/?utm_source=github&utm_medium=referral&utm_campaign=technically_tony&utm_content=starter).

**Technically Tony · Zamora Marketing**
