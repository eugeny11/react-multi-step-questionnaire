import { createSlice } from '@reduxjs/toolkit';
import { questionnaireSteps } from './questionnaireConfig.js';
import { submitQuestionnaire } from './questionnaireSubmit.js';

function createInitialState() {
    const answers = {};

    questionnaireSteps.forEach((step) => {
        step.fields.forEach((field) => {
            answers[field.id] =
                field.type === 'checkbox' ? [] : '';
        });
    });

    return {
        currentStep: 0,
        answers,
        submitStatus: 'idle',
        submitError: null
    };
}

const questionnaireSlice = createSlice({
    name: 'questionnaire',

    initialState: createInitialState(),

    reducers: {
        setAnswer(state, action) {
            const { fieldId, value } = action.payload;

            if (Object.hasOwn(state.answers, fieldId)) {
                state.answers[fieldId] = value;
            }
        },

        toggleAnswer(state, action) {
            const { fieldId, value } = action.payload;

            const selected = state.answers[fieldId];

            if (!Array.isArray(selected)) {
                return;
            }

            const index = selected.indexOf(value);

            if (index === -1) {
                selected.push(value);
            } else {
                selected.splice(index, 1);
            }
        },

        nextStep(state) {
            if (state.currentStep < questionnaireSteps.length - 1) {
                state.currentStep += 1;
            }
        },

        previousStep(state) {
            if (state.currentStep > 0) {
                state.currentStep -= 1;
            }
        },

        resetQuestionnaire() {
            return createInitialState();
        }

        
    }, 

    extraReducers: (builder) => {
            builder
                .addCase(
                    submitQuestionnaire.pending,
                    (state) => {
                        state.submitStatus = 'loading';
                        state.submitError = null;
                    }
                )
                .addCase(
                    submitQuestionnaire.fulfilled,
                    (state) => {
                        state.submitStatus = 'succeeded';
                        state.submitError = null;
                    }
                )
                .addCase(
                    submitQuestionnaire.rejected,
                    (state, action) => {
                        state.submitStatus = 'failed';
                        state.submitError =
                            action.payload ||
                            action.error.message ||
                            'Submission failed.';
                    }
                );
        }
});

export const {
    setAnswer,
    toggleAnswer,
    nextStep,
    previousStep,
    resetQuestionnaire
} = questionnaireSlice.actions;

export default questionnaireSlice.reducer;