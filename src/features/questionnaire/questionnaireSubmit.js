import { createAsyncThunk } from '@reduxjs/toolkit';

import {
    validateQuestionnaire,
    hasErrors
} from './questionnaireValidation.js';

export const submitQuestionnaire = createAsyncThunk(
    'questionnaire/submit',

    async (answers, { rejectWithValue }) => {
        const errors = validateQuestionnaire(answers);

        if (hasErrors(errors)) {
            return rejectWithValue(
                'Please check your answers before submitting.'
            );
        }

        // Simulate an asynchronous API request.
        await new Promise(resolve => {
            setTimeout(resolve, 1000);
        });

        return {
            success: true,
            submittedAt: new Date().toISOString()
        };
    },

    {
        condition: (_, { getState }) => {
            const status =
                getState().questionnaire.submitStatus;

            return status !== 'loading' &&
                   status !== 'succeeded';
        }
    }
);