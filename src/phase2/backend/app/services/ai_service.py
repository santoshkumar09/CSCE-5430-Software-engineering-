def generate_application_materials(job_description: str):
    words = [w.strip(',.') for w in job_description.split() if len(w) > 6]
    keywords = list(dict.fromkeys(words))[:5]
    return {
        'resume_bullets': [
            'Built measurable project outcomes aligned with role requirements.',
            'Collaborated across teams to deliver reliable software features.',
            'Applied data-driven problem solving to improve user-facing workflows.'
        ],
        'cover_letter': 'Dear Hiring Team, I am excited to apply this experience to your role and contribute quickly with strong execution, communication, and product focus.',
        'missing_keywords': keywords,
        'interview_questions': [
            'Describe a project that matches this role.',
            'How do you prioritize tasks under deadline pressure?',
            'What tradeoffs did you make in a recent implementation?'
        ]
    }
