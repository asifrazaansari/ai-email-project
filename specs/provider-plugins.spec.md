# Provider Plugins Spec

## Goal

Represent Gmail, Office 365, Yahoo, and AOL through provider contracts that can be replaced by real
server-side integrations.

## Acceptance Criteria

- Gmail plugin declares OAuth2 and label capabilities.
- M365 plugin declares Microsoft OAuth2 and category capabilities.
- IMAP plugin declares encrypted credential and SMTP capabilities.
- Raw messages can normalize into the app email schema.

## Status

Done.
