
# React Multi-Step Questionnaire

A configuration-driven multi-step questionnaire application built with React, Redux Toolkit, and Vite.

Developed as a standalone portfolio project by Eugeny Iakovlev — Nemeton Web Portals.

## Live Demo

[Launch the application](https://eugeny11.github.io/react-multi-step-questionnaire/)

The application is automatically tested, built, and deployed to GitHub Pages using GitHub Actions.

## Project Overview

This application demonstrates a modular approach to building interactive questionnaires with centralized state management, dynamic form rendering, validation, persistent drafts, and asynchronous submission.

The project is an independent implementation inspired by previous experience with questionnaire-based applications.

## Features

- Configuration-driven questionnaire structure
- Four-step form navigation
- Dynamic radio, checkbox, select, and textarea fields
- Centralized state management with Redux Toolkit
- Field-level and step-level validation
- Persistent drafts using localStorage
- Automatic restoration of saved answers
- Review screen with formatted answers
- Asynchronous submission using createAsyncThunk
- Loading, success, and error states
- Duplicate submission prevention
- Questionnaire reset functionality
- Responsive interface
- Basic accessibility support

## Technology Stack

- React
- JavaScript (ES Modules)
- Redux Toolkit
- React Redux
- Immer
- Vite
- CSS3
- Web Storage API
- Node.js Test Runner

## Project Structure

```text
src/
├── app/
│   └── store.js
├── components/
│   ├── QuestionField.jsx
│   ├── Questionnaire.jsx
│   ├── QuestionnaireReview.jsx
│   └── Questionnaire.css
├── features/
│   └── questionnaire/
│       ├── questionnaireConfig.js
│       ├── questionnaireSelectors.js
│       ├── questionnaireSlice.js
│       ├── questionnaireStorage.js
│       ├── questionnaireSubmit.js
│       └── questionnaireValidation.js
├── App.jsx
├── index.css
└── main.jsx

tests/
└── questionnaire.test.js
```

## Architecture

The application separates presentation, state management, configuration, validation, persistence, and submission logic.

### Configuration-driven UI

Questionnaire steps, field types, labels, and available options are defined in a centralized configuration file.

React components generate the interface dynamically based on this configuration.

### State Management

Redux Toolkit manages questionnaire answers, navigation, and submission status.

Reducers handle synchronous state updates, while extraReducers handle the asynchronous submission lifecycle.

Selectors provide a consistent interface for accessing application state.

### Validation

Validation is implemented through independent JavaScript functions.

The application validates individual fields, questionnaire steps, and the complete questionnaire before submission.

### Draft Persistence

Redux state changes are synchronized with localStorage through a store subscription.

Saved drafts are validated and restored when the application initializes.

Drafts are cleared after successful submission.

### Asynchronous Submission

The submission workflow uses createAsyncThunk and handles three lifecycle states:

- Pending
- Fulfilled
- Rejected

The current implementation simulates an asynchronous API request. No questionnaire data is transmitted to an external server.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Testing

```bash
npm test
```

The project includes 13 automated unit tests covering:

- Required field validation
- Invalid answer handling
- Optional fields
- Redux state updates
- Checkbox selection
- Step navigation
- Navigation boundaries
- State reset
- Submission lifecycle

Current test results:

- Tests: 13
- Passed: 13
- Failed: 0

## Current Limitations

- API submission is simulated.
- No backend or database integration.
- Drafts are stored locally in the browser.
- Automated tests cover business logic rather than browser-level interactions.

## Author

Eugeny Iakovlev

Nemeton Web Portals — Serbia

Portfolio:
https://nemeton-webportals.co.rs/projects/

GitHub:
https://github.com/eugeny11
