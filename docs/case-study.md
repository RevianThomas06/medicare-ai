# MediCare AI

[Open the runnable demo guide](../README.md)

> This case study describes the original portfolio work. The accompanying code is a new implementation with fictional data. The images below are the original illustrative designs.

**Take an appointment request from first question to reminder**

I prototyped a scheduling flow that uses a symptom description to suggest a doctor, supports appointment booking and sends reminders.

Appointment booking · Practitioner matching · Reminders

## How can someone move from a description of their symptoms to an appointment request?

Guiding patients through a doctor appointment request.

## Project tour

Illustrative screens with sample data.

### Visit request

The patient describes the reason for a visit, chooses an appointment format and reviews fictional practitioner options.

[![Visit request](medicare.jpg)](medicare.jpg)

### Time selection

A weekly calendar puts available times beside the selected practitioner, appointment type and draft request.

[![Time selection](medicare-time-selection.jpg)](medicare-time-selection.jpg)

### Reminder preview

The appointment details and example reminder times appear together. The preview shows what a patient would receive without sending a message.

[![Reminder preview](medicare-reminder-preview.jpg)](medicare-reminder-preview.jpg)

## Reducing uncertainty during booking

MediCare AI is a scheduling prototype. I explored how a person could describe why they want an appointment, review a suggested practitioner and choose a time without having to repeat the same information at every step.

## From a description to a choice

The prototype uses a symptom description as an input to the practitioner suggestion. The person can review the proposed option and choose an appointment type. I kept the booking details visible because the user still needs to decide whom to see, when to attend and whether the selected format works for them.

## Keeping the request understandable

In the illustrated journey, choosing a time creates a draft summary with the practitioner, date and time together. A later screen shows an example booking and how two reminders would relate to it. The distinction matters if someone leaves the process after selecting a slot and returns expecting confirmation.

## Scope of the demonstration

The people, clinic and availability are fictional. The prototype has not been clinically validated and does not provide a diagnosis. Before a live rollout, I would test conflicting requests for the same slot, rescheduling, cancellation and whether an obsolete reminder is reliably withdrawn.
