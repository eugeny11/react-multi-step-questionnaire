import { configureStore } from '@reduxjs/toolkit';

import questionnaireReducer from
    '../features/questionnaire/questionnaireSlice';

import {
    loadDraft,
    saveDraft,
    clearDraft
} from '../features/questionnaire/questionnaireStorage';

const initialState = questionnaireReducer(
    undefined,
    { type: 'questionnaire/init' }
);

export const store = configureStore({
    reducer: {
        questionnaire: questionnaireReducer
    },

    preloadedState: {
        questionnaire: loadDraft(initialState)
    }
});

store.subscribe(() => {
    const state = store.getState().questionnaire;

    if (state.submitStatus === 'succeeded') {
        clearDraft();
        return;
    }

    saveDraft(state);
});