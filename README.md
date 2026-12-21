# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/medicare.svg"><img width="40" height="40" alt="" align="absmiddle" src="docs/medicare-on-light.svg"></picture> MediCare AI

Browse a fictional clinic, find a compatible appointment and preview the reminder schedule. The app is a scheduling prototype. It does not diagnose symptoms, provide medical advice or contact a clinic.

[![MediCare AI running in a browser](docs/preview.jpg)](docs/preview.jpg)

## Run the demo

Download and extract the project. Open [index.html](index.html) in a modern browser. The default demo works offline without a build or sign-in. **Reset demo** restores the fictional data and clears edits in this tab.

1. Change the visit type, format and preferred language to filter the sample roster. Try French with a video follow-up.
2. Select an available day and time. Reserve the demo slot, then go back to check that the time has disappeared.
3. Open **Reminders** to view the times 24 hours and two hours before the visit. Pause reminders or cancel the booking to free the slot.

## How it works

The matching function uses explicit preferences and checks the schedule at reservation time. It rejects unavailable slots and overlapping visits across practitioners. All times are fixed UTC examples in June 2026. The scheduler uses in-memory state for a single browser tab.

The original portfolio describes a broader idea. This independent demo uses no patient identifiers or free-text health records. The practitioner roster is fictional. There is no shared calendar, live appointment, notification service or medical model.

## Source and tests

[engine.js](engine.js) contains the domain logic and fixtures. [app.js](app.js) handles the workflow. [view.js](view.js) contains the interface helpers, and [styles.css](styles.css) controls the responsive layout.

Run `node --test` from this directory using Node.js 18 or newer. The [tests](test/workflow.test.cjs) use the built-in runner and need no package install.

## Portfolio gallery

The preview above is captured from this implementation. The three original design examples below are described in the [full portfolio case study](docs/case-study.md).

| Visit request | Time selection | Reminder preview |
| --- | --- | --- |
| [![Visit request](docs/medicare.jpg)](docs/medicare.jpg) | [![Time selection](docs/medicare-time-selection.jpg)](docs/medicare-time-selection.jpg) | [![Reminder preview](docs/medicare-reminder-preview.jpg)](docs/medicare-reminder-preview.jpg) |
