const shot = (src, label) => ({
    src: 'images/' + src, label
});
const projects = [
    {
        id: 'mobile',
        group: 'NerdyBee',
        name: 'Mobile app',
        category: 'NerdyBee / 01',
        medium: 'Mobile application',
        tools: 'React Native, Expo, TypeScript',
        description: 'A learning assistant designed for the phone: scan a question, explore an explanation, create flashcards and work with AI writing tools.',
        url: 'https://play.google.com/store/apps/details?id=com.nerdybee&hl=en',
        images: [
            shot('nerdybee-mobile-1.png', 'Mobile home'),
            shot('nerdybee-mobile-2.png', 'Learning assistant'),
            shot('nerdybee-mobile-3.png', 'Study tools')
        ]
    },
    {
        id: 'extension',
        group: 'NerdyBee',
        name: 'Chrome extension',
        category: 'NerdyBee / 02',
        medium: 'Browser extension',
        tools: 'React, TypeScript, Manifest V3, Mantine, Zustand',
        description: 'An AI learning assistant that lives inside the browser, with a draggable sidebar, screenshot capture and conversation history.',
        url: 'https://chromewebstore.google.com/detail/nerdy-bee-homework-ai-ass/pmaahpjfdknohegklfajgbdchmfccfhj',
        images: [
            shot('nerdybee/extension/nerdybee-extension-1.png', 'Extension sidebar'),
            shot('nerdybee/extension/nerdybee-extension-2.png', 'Screenshot capture'),
            shot('nerdybee/extension/nerdybee-extension-3.png', 'Writing Compose'),
            shot('nerdybee/extension/nerdybee-extension-4.png', 'Question Configuration'),
            shot('nerdybee/extension/nerdybee-extension-5.png', 'Sidebar Icon'),
            shot('nerdybee/extension/nerdybee-extension-6.png', 'Language Configuration'),
            shot('nerdybee/extension/nerdybee-extension-7.png', 'Answer Preview'),
            shot('nerdybee/extension/nerdybee-extension-8.png', 'Highlight Feature'),
            shot('nerdybee/extension/nerdybee-extension-9.png', 'Paywall')
        ]
    },
    {
        id: 'website',
        group: 'NerdyBee',
        name: 'Website',
        category: 'NerdyBee / 03',
        medium: 'Website',
        tools: 'Next.js, React, TypeScript',
        description: 'The web presence for NerdyBee, introducing its learning tools and cross-platform product experience.',
        url: 'https://nerdybee.ai/',
        images: [
            shot('nerdybee/web/nerdybee-web-1.png', 'Website Light Mode'),
            shot('nerdybee/web/nerdybee-web-2.png', 'Website Dark Mode'),
            shot('nerdybee/web/nerdybee-web-3.png', 'App Platforms'),
            shot('nerdybee/web/nerdybee-web-4.png', 'Website Features Light'),
            shot('nerdybee/web/nerdybee-web-5.png', 'Website Features Dark'),
            shot('nerdybee/web/nerdybee-web-6.png', 'FAQ'),
            shot('nerdybee/web/nerdybee-web-7.png', 'Contact Page'),
            shot('nerdybee/web/nerdybee-web-8.png', 'Download')
        ]
    },
    {
        id: 'teacher',
        group: 'Other work',
        name: 'Teacher AI',
        category: 'Learning tools',
        medium: 'Web application',
        tools: 'JavaScript, AI integration',
        description: 'A collection of AI-assisted study tools, from step-by-step tutoring and lesson summaries to flashcards and interactive quizzes.',
        url: 'https://github.com/Iyed-bit/TeacherAI',
        images: [
            shot('teacher-ai/teacher-ai-1.png', 'Teacher AI Light Mode'),
            shot('teacher-ai/teacher-ai-2.png', 'Teacher AI Dark mode'),
            shot('teacher-ai/teacher-ai-3.png', 'Question'),
            shot('teacher-ai/teacher-ai-4.png', 'Summarizer Text Extraction'),
            shot('teacher-ai/teacher-ai-5.png', 'Summary'),
            shot('teacher-ai/teacher-ai-6.png', 'Study Time Tracker'),
            shot('teacher-ai/teacher-ai-7.png', 'Quiz Generator Page'),
            shot('teacher-ai/teacher-ai-8.png', 'Quiz Answer 1'),
            shot('teacher-ai/teacher-ai-9.png', 'Quiz Answer 2'),
            shot('teacher-ai/teacher-ai-10.png', 'Generated Flashcards'),
            shot('teacher-ai/teacher-ai-11.png', 'Quiz feedback')
        ]
    },
    {
        id: 'missing-people',
        group: 'Other work',
        name: 'Missing People — Face Detection',
        category: 'Computer vision',
        medium: 'AI prototype',
        tools: 'Python, Streamlit, InsightFace',
        description: 'A computer vision prototype exploring facial recognition to assist in identifying missing people by comparing facial embeddings.',
        url: 'https://github.com/Iyed-bit/Missing-People-Face-Detection',
        images: [
            shot('missing-people/missing-people-1.png', 'Face Recognition Interface'),
            shot('missing-people/missing-people-2.png', 'Matching Results 1'),
            shot('missing-people/missing-people-3.png', 'Matching Results 2')
        ]
    },
    {
        id: 'reaction',
        group: 'Other work',
        name: 'Reaction Time Tracker',
        category: 'Interactive experiment',
        medium: 'Interactive tool',
        tools: 'Interactive programming',
        description: 'An experiment in measuring reaction time through a simple interactive experience.',
        url: 'https://www.tinkercad.com/things/aOtHLtRmXjG-reaction-time-tracker?sharecode=Ydj3E1goTbCu_xW9kJ0AhR8PRO5R4sKApAPkons6NQU',
        images: [
            shot('reaction-time-tracker/reaction-time-tracker-1.png', 'Circuit Overview'),
            shot('reaction-time-tracker/reaction-time-tracker-2.png', 'Start Screen'),
            shot('reaction-time-tracker/reaction-time-tracker-3.png', 'Reaction Time Result'),
            shot('reaction-time-tracker/reaction-time-tracker-4.png', 'Schematic View'),
            shot('reaction-time-tracker/reaction-time-tracker-5.png', 'Used Components')
        ]
    }
];
