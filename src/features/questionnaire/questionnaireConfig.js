export const questionnaireSteps = [
    {
        id: 'request',
        title: 'Your request',
        description: 'Tell us what kind of service you need.',
        fields: [
            {
                id: 'service',
                type: 'radio',
                label: 'What service are you looking for?',
                required: true,
                options: [
                    { value: 'development', label: 'Web development' },
                    { value: 'maintenance', label: 'Website maintenance' },
                    { value: 'consulting', label: 'Technical consulting' },
                    { value: 'other', label: 'Other service' }
                ]
            },
            {
                id: 'projectDescription',
                type: 'textarea',
                label: 'Describe your project',
                required: true
            }
        ]
    },
    {
        id: 'preferences',
        title: 'Your preferences',
        description: 'Specify your collaboration requirements.',
        fields: [
            {
                id: 'collaboration',
                type: 'radio',
                label: 'Preferred collaboration format',
                required: true,
                options: [
                    { value: 'remote', label: 'Remote' },
                    { value: 'onsite', label: 'On-site' },
                    { value: 'flexible', label: 'Flexible' }
                ]
            },
            {
                id: 'requirements',
                type: 'checkbox',
                label: 'Additional requirements',
                required: false,
                options: [
                    { value: 'support', label: 'Ongoing support' },
                    { value: 'documentation', label: 'Documentation' },
                    { value: 'optimization', label: 'Performance optimization' },
                    { value: 'seo', label: 'Technical SEO' }
                ]
            }
        ]
    },
    {
        id: 'budget',
        title: 'Budget and timeline',
        description: 'Define your budget and expected timeline.',
        fields: [
            {
                id: 'budget',
                type: 'select',
                label: 'Estimated budget',
                required: true,
                options: [
                    { value: 'under-500', label: 'Under €500' },
                    { value: '500-1000', label: '€500–1,000' },
                    { value: '1000-3000', label: '€1,000–3,000' },
                    { value: 'over-3000', label: 'Over €3,000' }
                ]
            },
            {
                id: 'timeline',
                type: 'radio',
                label: 'Expected timeline',
                required: true,
                options: [
                    { value: 'urgent', label: 'As soon as possible' },
                    { value: 'month', label: 'Within a month' },
                    { value: 'flexible', label: 'Flexible timeline' }
                ]
            }
        ]
    },
    {
        id: 'review',
        title: 'Review your request',
        description: 'Check your answers before submitting.',
        fields: []
    }
];