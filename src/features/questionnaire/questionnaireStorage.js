import { questionnaireSteps } from './questionnaireConfig.js';

const STORAGE_KEY = 'service-questionnaire-draft-v1';

export function loadDraft(initialState) {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) {
            return initialState;
        }

        const draft = JSON.parse(saved);

        if (!draft || typeof draft.answers !== 'object' ||
            draft.answers === null) {
            return initialState;
        }

        const answers = { ...initialState.answers };

        questionnaireSteps.forEach(step => {
            step.fields.forEach(field => {
                const value = draft.answers[field.id];

                if (field.type === 'checkbox') {
                    if (Array.isArray(value)) {
                        answers[field.id] = value.filter(item =>
                            field.options.some(
                                option => option.value === item
                            )
                        );
                    }
                } else if (field.type === 'textarea') {
                    if (typeof value === 'string') {
                        answers[field.id] = value;
                    }
                } else if (field.options?.some(
                    option => option.value === value
                )) {
                    answers[field.id] = value;
                }
            });
        });

        const currentStep =
            Number.isInteger(draft.currentStep) &&
            draft.currentStep >= 0 &&
            draft.currentStep < questionnaireSteps.length
                ? draft.currentStep
                : 0;

        return {
            ...initialState,
            currentStep,
            answers
        };

    } catch {
        return initialState;
    }
}

export function saveDraft(state) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                currentStep: state.currentStep,
                answers: state.answers
            })
        );
    } catch {
        // Storage may be unavailable.
    }
}

export function clearDraft() {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch {
        // Storage may be unavailable.
    }
}