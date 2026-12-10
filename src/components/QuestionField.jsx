
function QuestionField({
    field,
    value,
    error,
    onChange,
    onToggle
}) {
    const errorId = `${field.id}-error`;

    const renderOptions = () => (
        <div className="question-options">
            {field.options.map(option => {
                const isCheckbox = field.type === 'checkbox';

                const isChecked = isCheckbox
                    ? Array.isArray(value) &&
                      value.includes(option.value)
                    : value === option.value;

                return (
                    <label
                        key={option.value}
                        className={`question-option ${
                            isChecked ? 'is-selected' : ''
                        }`}
                    >
                        <input
                            type={field.type}
                            name={field.id}
                            value={option.value}
                            checked={isChecked}
                            aria-invalid={Boolean(error)}
                            aria-describedby={
                                error ? errorId : undefined
                            }
                            onChange={() => {
                                if (isCheckbox) {
                                    onToggle(field.id, option.value);
                                } else {
                                    onChange(field.id, option.value);
                                }
                            }}
                        />

                        <span>{option.label}</span>
                    </label>
                );
            })}
        </div>
    );

    const renderInput = () => {
        switch (field.type) {
            case 'radio':
            case 'checkbox':
                return renderOptions();

            case 'select':
                return (
                    <select
                        id={field.id}
                        name={field.id}
                        className="question-select"
                        value={value ?? ''}
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                            error ? errorId : undefined
                        }
                        onChange={event =>
                            onChange(field.id, event.target.value)
                        }
                    >
                        <option value="">
                            Select an option
                        </option>

                        {field.options.map(option => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>
                );

            case 'textarea':
                return (
                    <textarea
                        id={field.id}
                        name={field.id}
                        className="question-textarea"
                        value={value ?? ''}
                        rows={5}
                        maxLength={2000}
                        placeholder="Describe your requirements..."
                        aria-invalid={Boolean(error)}
                        aria-describedby={
                            error ? errorId : undefined
                        }
                        onChange={event =>
                            onChange(field.id, event.target.value)
                        }
                    />
                );

            default:
                return null;
        }
    };

    const isGroup =
        field.type === 'radio' ||
        field.type === 'checkbox';

    const fieldLabel = (
        <>
            {field.label}
            {field.required && (
                <span className="question-required"> *</span>
            )}
        </>
    );

    const errorMessage = error && (
        <p
            id={errorId}
            className="question-error"
            role="alert"
        >
            {error}
        </p>
    );

    if (isGroup) {
        return (
            <fieldset className="question-field">
                <legend className="question-label">
                    {fieldLabel}
                </legend>

                {renderInput()}
                {errorMessage}
            </fieldset>
        );
    }

    return (
        <div className="question-field">
            <label
                className="question-label"
                htmlFor={field.id}
            >
                {fieldLabel}
            </label>

            {renderInput()}
            {errorMessage}
        </div>
    );
}

export default QuestionField;
