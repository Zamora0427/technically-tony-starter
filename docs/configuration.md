# Configuration

Use plain text in examples/project.json. Provide HTTPS website and docs URLs, root-relative files under assets/ and a repository slug. Use UNLICENSED for pending or private work. MIT and Apache-2.0 are metadata choices for new work. Supply the reviewed terms separately and preserve original notices. Check generated files with git diff and git status.

The demo reads no environment variables. For integrations, copy .env.example to an ignored local .env, supply secrets at runtime from your host and validate missing settings on startup. Never bundle secrets into client code. Update SECURITY.md with your own reporting channel.
