
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import QuestionField from './QuestionField';
import QuestionnaireReview from './QuestionnaireReview';

import './Questionnaire.css';

import {
    setAnswer,
    toggleAnswer,
    nextStep,
    previousStep,
    resetQuestionnaire
} from '../features/questionnaire/questionnaireSlice';

import {
    selectQuestionnaire,
    selectAnswers,
    selectCurrentStep,
    selectCurrentStepConfig,
    selectTotalSteps,
    selectIsFirstStep,
    selectIsLastStep,
    selectProgress
} from '../features/questionnaire/questionnaireSelectors';

import {
    validateStep,
    hasErrors
} from '../features/questionnaire/questionnaireValidation';

import {
    submitQuestionnaire
} from '../features/questionnaire/questionnaireSubmit';

function Questionnaire() {
    const dispatch = useDispatch();

    const answers = useSelector(selectAnswers);
    const currentStep = useSelector(selectCurrentStep);
    const step = useSelector(selectCurrentStepConfig);
    const totalSteps = useSelector(selectTotalSteps);
    const isFirstStep = useSelector(selectIsFirstStep);
    const isLastStep = useSelector(selectIsLastStep);
    const progress = useSelector(selectProgress);

    const { submitStatus, submitError } =
        useSelector(selectQuestionnaire);

    const [showErrors, setShowErrors] = useState(false);

    const isSubmitting = submitStatus === 'loading';

    const errors = showErrors
        ? validateStep(step, answers)
        : {};

    function handleChange(fieldId, value) {
        dispatch(setAnswer({ fieldId, value }));
    }

    function handleToggle(fieldId, value) {
        dispatch(toggleAnswer({ fieldId, value }));
    }

    function handleNext(event) {
        event.preventDefault();

        if (isSubmitting) {
            return;
        }

        if (isLastStep) {
            dispatch(submitQuestionnaire(answers));
            return;
        }

        const stepErrors = validateStep(step, answers);

        if (hasErrors(stepErrors)) {
            setShowErrors(true);
            return;
        }

        setShowErrors(false);
        dispatch(nextStep());
    }

    function handlePrevious() {
        if (isSubmitting) {
            return;
        }

        setShowErrors(false);
        dispatch(previousStep());
    }

    function handleReset() {
        setShowErrors(false);
        dispatch(resetQuestionnaire());
    }

    if (submitStatus === 'succeeded') {
        return (
            <section className="questionnaire">
                <div className="questionnaire-success">

                    <div
                        className="success-icon"
                        aria-hidden="true"
                    >
                        ✓
                    </div>

                    <h2>Request submitted successfully</h2>

                    <p>
                        Thank you for completing the questionnaire.
                    </p>

                    <p className="success-demo-note">
                        This is a demonstration application.
                        No data has been sent to a real server.
                    </p>

                    <button
                        type="button"
                        className="button button-primary"
                        onClick={handleReset}
                    >
                        Start new questionnaire
                    </button>

                </div>
            </section>
        );
    }

    return (
        <section className="questionnaire">

            <div className="questionnaire-progress">

                <div className="questionnaire-progress-info">
                    <span>
                        Step {currentStep + 1} of {totalSteps}
                    </span>

                    <span>{progress}%</span>
                </div>

                <progress
                    value={progress}
                    max={100}
                    aria-label="Questionnaire progress"
                />

            </div>

            <header className="questionnaire-header">
                <h2>{step.title}</h2>
                <p>{step.description}</p>
            </header>

            <form
                className="questionnaire-form"
                onSubmit={handleNext}
                aria-busy={isSubmitting}
                noValidate
            >

                <div className="questionnaire-fields">

                    {isLastStep ? (
                        <QuestionnaireReview answers={answers} />
                    ) : (
                        step.fields.map(field => (
                            <QuestionField
                                key={field.id}
                                field={field}
                                value={answers[field.id]}
                                error={errors[field.id]}
                                onChange={handleChange}
                                onToggle={handleToggle}
                            />
                        ))
                    )}

                </div>

                {isLastStep && submitStatus === 'failed' && (
                    <div
                        className="submission-error"
                        role="alert"
                    >
                        {submitError}
                    </div>
                )}

                <div className="questionnaire-navigation">

                    <button
                        type="button"
                        className="button button-secondary"
                        disabled={isFirstStep || isSubmitting}
                        onClick={handlePrevious}
                    >
                        Back
                    </button>

                    <button
                        type="submit"
                        className="button button-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting && (
                            <span
                                className="button-spinner"
                                aria-hidden="true"
                            />
                        )}

                        {isSubmitting
                            ? 'Submitting...'
                            : isLastStep
                                ? 'Submit request'
                                : 'Continue'
                        }
                    </button>

                </div>

            </form>

        </section>
    );
}

export default Questionnaire;
