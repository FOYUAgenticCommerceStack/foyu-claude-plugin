# RELEASING.md: FOYU for Claude Code

Claude Code installs the plugin from this repository's marketplace file, so `main` is what people get.

## Steps

1. Open a pull request that bumps `version` in `plugins/foyu/.claude-plugin/plugin.json` and in `.claude-plugin/marketplace.json` and adds a `CHANGELOG.md` section.
2. Merge it when CI is green.
3. The owner publishes a GitHub release with the tag `v<version>` ([new release](https://github.com/FOYUAgenticCommerceStack/foyu-claude-plugin/releases/new)).
4. People update with `/plugin marketplace update foyu` in Claude Code.

## Deprecation

A skill or agent that is renamed keeps its old name as a pointer for one minor release.

## Who can release

Only the owner publishes releases. Coding agents prepare the pull request and the release notes.
