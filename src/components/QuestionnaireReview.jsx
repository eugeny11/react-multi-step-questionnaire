import {
    questionnaireSteps
} from '../features/questionnaire/questionnaireConfig';

function formatAnswer(field, value) {
    if (field.type === 'checkbox') {
        if (!Array.isArray(value) || value.length === 0) {
            return 'Not specified';
        }

        return value.map(item => {
            const option = field.options.find(
                option => option.value === item
            );

            return option?.label ?? item;
        }).join(', ');
    }

    if (field.type === 'radio' || field.type === 'select') {
        const option = field.options.find(
            option => option.value === value
        );

        return option?.label ?? 'Not specified';
    }

    return value?.trim() || 'Not specified';
}

function QuestionnaireReview({ answers }) {
    const reviewSteps = questionnaireSteps.filter(
        step => step.fields.length > 0
    );

    return (
        <div className="questionnaire-review">

            {reviewSteps.map(step => (
                <section
                    key={step.id}
                    className="review-section"
                >
                    <h3>{step.title}</h3>

                    <dl className="review-list">

                        {step.fields.map(field => (
                            <div
                                key={field.id}
                                className="review-item"
                            >
                                <dt>{field.label}</dt>

                                <dd>
                                    {formatAnswer(
                                        field,
                                        answers[field.id]
                                    )}
                                </dd>
                            </div>
                        ))}

                    </dl>
                </section>
            ))}

            <p className="review-note">
                Please make sure your information is correct.
                You can go back to update your answers.
            </p>

        </div>
    );
}

export default QuestionnaireReview;