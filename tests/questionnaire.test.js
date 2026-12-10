import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
    questionnaireSteps
} from '../src/features/questionnaire/questionnaireConfig.js';

import {
    validateStep,
    validateQuestionnaire,
    hasErrors
} from '../src/features/questionnaire/questionnaireValidation.js';

import questionnaireReducer, {
    setAnswer,
    toggleAnswer,
    nextStep,
    previousStep,
    resetQuestionnaire
} from '../src/features/questionnaire/questionnaireSlice.js';

import {
    submitQuestionnaire
} from '../src/features/questionnaire/questionnaireSubmit.js';

function getInitialState() {
    return questionnaireReducer(
        undefined,
        { type: 'test/init' }
    );
}

const validAnswers = {
    service: 'development',
    projectDescription: 'A responsive WordPress website.',
    collaboration: 'remote',
    requirements: ['documentation', 'seo'],
    budget: '500-1000',
    timeline: 'month'
};

// Validation tests

test('Rejects empty required fields', () => {
    const state = getInitialState();

    const errors = validateStep(
        questionnaireSteps[0],
        state.answers
    );

    assert.ok(errors.service);
    assert.ok(errors.projectDescription);
});

test('Rejects invalid service option', () => {
    const errors = validateQuestionnaire({
        ...validAnswers,
        service: 'invalid-service'
    });

    assert.ok(errors.service);
});

test('Rejects short project description', () => {
    const errors = validateQuestionnaire({
        ...validAnswers,
        projectDescription: 'Short'
    });

    assert.ok(errors.projectDescription);
});

test('Accepts valid questionnaire answers', () => {
    const errors = validateQuestionnaire(validAnswers);

    assert.equal(hasErrors(errors), false);
});

test('Accepts empty optional checkbox group', () => {
    const errors = validateQuestionnaire({
        ...validAnswers,
        requirements: []
    });

    assert.equal(hasErrors(errors), false);
});

// Redux reducer tests

test('Updates a single answer', () => {
    const initialState = getInitialState();

    const state = questionnaireReducer(
        initialState,
        setAnswer({
            fieldId: 'service',
            value: 'development'
        })
    );

    assert.equal(state.answers.service, 'development');
    assert.equal(initialState.answers.service, '');
});

test('Adds and removes checkbox answers', () => {
    let state = getInitialState();

    const action = toggleAnswer({
        fieldId: 'requirements',
        value: 'documentation'
    });

    state = questionnaireReducer(state, action);

    assert.deepEqual(
        state.answers.requirements,
        ['documentation']
    );

    state = questionnaireReducer(state, action);

    assert.deepEqual(state.answers.requirements, []);
});

test('Navigates between questionnaire steps', () => {
    let state = getInitialState();

    state = questionnaireReducer(state, nextStep());
    assert.equal(state.currentStep, 1);

    state = questionnaireReducer(state, previousStep());
    assert.equal(state.currentStep, 0);
});

test('Prevents navigation outside valid steps', () => {
    let state = getInitialState();

    state = questionnaireReducer(state, previousStep());

    assert.equal(state.currentStep, 0);

    for (let i = 0; i < 10; i++) {
        state = questionnaireReducer(state, nextStep());
    }

    assert.equal(
        state.currentStep,
        questionnaireSteps.length - 1
    );
});

test('Resets questionnaire state', () => {
    let state = getInitialState();

    state = questionnaireReducer(
        state,
        setAnswer({
            fieldId: 'service',
            value: 'development'
        })
    );

    state = questionnaireReducer(state, nextStep());

    state = questionnaireReducer(
        state,
        resetQuestionnaire()
    );

    assert.deepEqual(state, getInitialState());
});

// Submission lifecycle tests

test('Handles pending submission', () => {
    const state = questionnaireReducer(
        getInitialState(),
        submitQuestionnaire.pending('test-request', validAnswers)
    );

    assert.equal(state.submitStatus, 'loading');
    assert.equal(state.submitError, null);
});

test('Handles successful submission', () => {
    const state = questionnaireReducer(
        getInitialState(),
        submitQuestionnaire.fulfilled(
            { success: true },
            'test-request',
            validAnswers
        )
    );

    assert.equal(state.submitStatus, 'succeeded');
    assert.equal(state.submitError, null);
});

test('Handles failed submission', () => {
    const state = questionnaireReducer(
        getInitialState(),
        submitQuestionnaire.rejected(
            null,
            'test-request',
            validAnswers,
            'Submission failed.'
        )
    );

    assert.equal(state.submitStatus, 'failed');
    assert.equal(state.submitError, 'Submission failed.');
});