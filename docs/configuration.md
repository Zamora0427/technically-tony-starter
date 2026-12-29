# Configuration

Run initialization in a fresh template copy before changing the guide. Setup refuses an edited README, a linked README or an existing `STARTER.md` or `project.json`. Keep any edits and start from another clean copy if setup refuses. The original guide remains in `STARTER.md` after setup.

For template maintainers, review any change to the distributed README together with its `guideDigest` in `init.mjs`. Print the new digest in the uninitialized source tree with the command below. Normalize line endings only. Update the pin after review and run `node --test` before release.

```sh
node -e "const s=require('node:fs').readFileSync('README.md','utf8').replaceAll('\r\n','\n'); console.log(require('node:crypto').createHash('sha256').update(s).digest('hex'))"
```

Use plain text in examples/project.json. Provide HTTPS website and docs URLs, root-relative files under assets/ and a repository slug. Use UNLICENSED for pending or private work. MIT and Apache-2.0 are metadata choices for new work. Supply the reviewed terms separately and preserve original notices. Check generated files with git diff and git status.

The demo reads no environment variables. For integrations, copy .env.example to an ignored local .env, supply secrets at runtime from your host and validate missing settings on startup. Never bundle secrets into client code. Update SECURITY.md with your own reporting channel.
