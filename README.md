# @n8n-dev/n8n-nodes-clubhouseapi

![clubhouseapi Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-clubhouseapi.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-clubhouseapi)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing clubhouseapi API integrations by hand.**

Every time you connect n8n to clubhouseapi, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to clubhouseapi took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-clubhouseapi
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-clubhouseapi`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **clubhouseapi API** → paste your API key
3. Drag the **clubhouseapi** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (41 operations)</summary>

- Post Call phone number auth
- Get Clubhouse uses this to check for updates when app is not installed from App Store eg TestFlight
- Post checks waitlist status
- Post Call phone number auth
- Post creates a channel
- Post follows a user
- Get actionable notifications the bell again
- Get s all topics
- Get all channels
- Post gets club by ID
- Post looks up clubs by topic
- Post is fetched when you tap Create Room
- Get the Upcoming for You page
- Post get a list of the users and clubs that this user is following Returned users have bios truncated to 80 characters
- Get notifications the bell icon
- Post gets online friends on the app homepage
- Post looks up user profile by ID
- Post gets release notes
- Get notification settings
- Post find users to invite to clubs based on phone number
- Get s suggested follows during signup
- Post find people to follow by uploading contacts during signup
- Post find similar users The Sparkles button on Clubhouse s profile page
- Post find users to invite based on phone number
- Post gets suggested users when you start a private room
- Post looks up topic by ID
- Get looks up users by topic
- Get called during signup
- Post wave to another user on the waitlist to give them access
- Post invite a user to the app using one of your invites
- Post join a channel
- Post leave a channel
- Post gets user
- Post analytics
- Post gets an access token from a refresh token
- Post Resend phone number auth
- Post search clubs
- Post search for users
- Post Starts phone number auth
- Post updates notification during signup
- Post edits username

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from clubhouseapi docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official clubhouseapi OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **clubhouseapi** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the clubhouseapi API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
