# Release checklist

1. Use feat/, fix/ or docs/ branches and imperative commit summaries. Review the diff and test failures in a pull request.
2. Run demo, tests and any project build. Verify fresh setup, links, mobile and desktop graphics, keyboard access and failure paths.
3. Review dependency and workflow changes, permissions, licenses, privacy, synthetic fixtures, secrets and logs. Replace default branding and security contact.
4. Update API, configuration, migration steps, changelog and rollback notes. Use SemVer major for breaking changes, minor for features and patch for compatible fixes.
5. After approval, tag vX.Y.Z, publish release notes with limitations and verify the downloadable artifact. Revert through a new commit if needed.
