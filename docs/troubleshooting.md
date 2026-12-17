# Troubleshooting

- Missing module or file — run from the root containing demo.mjs and check filename case.
- Invalid URL — supply an absolute HTTP or HTTPS URL. Empty UTM values return null.
- Initialization stopped — inspect project.json and STARTER.md first. Merge changes manually into an initialized project. Restore from your own backup if interrupted.
- CI differs — check the Node major, ignored files and case sensitivity on Linux.
