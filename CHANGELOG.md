# Changelog

All notable changes to this project are documented in this file.

The format is based on Keep a Changelog, and this project follows Semantic Versioning.

## [Unreleased]

### Planned

- Add extension settings for enabling or disabling auto-convert on paste.
- Add optional formatting improvements for converted SVG output.

## [0.0.1] - 2026-03-23

### Added

- Initial extension command: `SVG to React: Convert SVG`.
- Automatic SVG conversion on paste.
- Attribute conversion from SVG style to React JSX style.
- Cleanup for common SVG metadata attributes.
- File-type guard for `.ts`, `.tsx`, `.js`, and `.jsx`.
- Base unit tests for SVG transformation behavior.

### Fixed

- Fixed empty-output conversion path caused by XML serialization logic.
- Fixed paste replacement range to correctly replace inserted text.
- Fixed task matcher configuration for esbuild watch tasks.