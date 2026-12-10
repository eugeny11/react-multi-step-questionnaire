import { questionnaireSteps } from './questionnaireConfig.js';

export const selectQuestionnaire = (state) =>
    state.questionnaire;

export const selectAnswers = (state) =>
    selectQuestionnaire(state).answers;

export const selectCurrentStep = (state) =>
    selectQuestionnaire(state).currentStep;

export const selectCurrentStepConfig = (state) =>
    questionnaireSteps[selectCurrentStep(state)];

export const selectAnswer = (state, fieldId) =>
    selectAnswers(state)[fieldId];

export const selectTotalSteps = () =>
    questionnaireSteps.length;

export const selectIsFirstStep = (state) =>
    selectCurrentStep(state) === 0;

export const selectIsLastStep = (state) =>
    selectCurrentStep(state) === questionnaireSteps.length - 1;

export const selectProgress = (state) =>
    Math.round(
        ((selectCurrentStep(state) + 1) /
            questionnaireSteps.length) * 100
    );