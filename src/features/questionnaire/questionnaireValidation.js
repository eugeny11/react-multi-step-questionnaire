import { questionnaireSteps } from './questionnaireConfig.js';

export function validateField(field, value) {
    const isEmpty =
        value === undefined ||
        value === null ||
        (typeof value === 'string' && value.trim() === '') ||
        (Array.isArray(value) && value.length === 0);

    if (isEmpty) {
        return field.required
            ? 'This field is required.'
            : null;
    }

    switch (field.type) {
        case 'radio':
        case 'select': {
            const isValid = field.options.some(
                option => option.value === value
            );

            return isValid
                ? null
                : 'Please select a valid option.';
        }

        case 'checkbox': {
            if (!Array.isArray(value)) {
                return 'Invalid selection.';
            }

            const isValid = value.every(
                item => field.options.some(
                    option => option.value === item
                )
            );

            return isValid
                ? null
                : 'One or more selected options are invalid.';
        }

        case 'textarea': {
            if (typeof value !== 'string') {
                return 'Invalid text value.';
            }

            if (value.trim().length < 10) {
                return 'Please enter at least 10 characters.';
            }

            if (value.length > 2000) {
                return 'Please enter no more than 2000 characters.';
            }

            return null;
        }

        default:
            return 'Unsupported field type.';
    }
}

export function validateStep(step, answers) {
    const errors = {};

    step.fields.forEach(field => {
        const error = validateField(
            field,
            answers[field.id]
        );

        if (error) {
            errors[field.id] = error;
        }
    });

    return errors;
}

export function validateQuestionnaire(answers) {
    const errors = {};

    questionnaireSteps.forEach(step => {
        Object.assign(
            errors,
            validateStep(step, answers)
        );
    });

    return errors;
}

export function hasErrors(errors) {
    return Object.keys(errors).length > 0;
}