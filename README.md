# Clear Form — Accessible Contact Form

A responsive contact form for the fictional Lakeside Cycles bicycle shop. It validates the visitor's name, email address, subject and message, explains errors beside the relevant fields, and supports keyboard and screen-reader users. This is an internship practice project: it does not send messages to a server.

**Built for:** Workora Web Development — Task 5 of 7

**Live page:** Add your GitHub Pages URL after publishing.

## Features

- Four required, labelled fields with useful hints and autocomplete where appropriate.
- JavaScript validation with clear, field-specific error messages.
- `aria-describedby` connects controls to their hints, errors and message counter; `aria-invalid` marks invalid fields.
- `aria-live` announces newly displayed field errors to screen readers.
- On submit, an error summary lists every problem and links to its field. Focus moves to the summary.
- A trimmed-character counter for the message field.
- A focused thank-you panel after valid submission, with an option to write another message.
- Responsive layout, skip link and visible keyboard focus styles.

## Run locally

Requires Node.js 20 or newer. No npm packages are needed.

```bash
node serve.mjs
```

Open `http://localhost:8080`, then run the automated checks in a second terminal:

```bash
node check.mjs
```

## Automated checks

The supplied task checker passes **23 of 23 checks**.

## Before submission

- [ ] Complete a keyboard-only test (Tab, Shift+Tab, Enter and Space); verify the focus indicator and error-summary links.
- [ ] Test with a screen reader if available.
- [ ] Run Lighthouse in Chrome or Edge and save a screenshot showing the Accessibility score.
- [ ] Add the screenshot to this folder and update this README with its filename and the live GitHub Pages URL.
- [ ] Push the project to a public GitHub repository and enable GitHub Pages from the `main` branch and `/ (root)`.
- [ ] Open both the repository and live page in an incognito/private window before submitting.

## What I learned

This project helped me practise accessible form structure, field-level JavaScript validation, and communicating errors with ARIA. I also learned to move keyboard focus to a useful error summary after an unsuccessful submission.
