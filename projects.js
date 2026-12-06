const shot = (src, label) => ({
    src: 'images/' + src, label
});
const projects = [
    {
        id: 'mobile',
        group: 'Professional experience',
        name: 'Mobile app',
        category: 'NerdyBee / 01',
        medium: 'Mobile application',
        tools: 'React Native, Expo, TypeScript, Go',
        description: `An AI-powered mobile learning assistant built with React Native, Expo, TypeScript and Go.
Features OCR-based question solving through camera and gallery inputs, interactive AI conversations, grammar and writing tools, flashcard decks, conversation history, configurable study modes and multilingual support.
Also includes account and language settin   gs, onboarding, feedback and customizable AI preferences, among other capabilities.`,
        url: 'https://play.google.com/store/apps/details?id=com.nerdybee&hl=en',
        images: [
            shot('nerdybee/mobile/nerdybee-mobile-1.png', 'Login'),
            shot('nerdybee/mobile/nerdybee-mobile-dark.png', 'System Theme'),
            shot('nerdybee/mobile/nerdybee-mobile-2.png', 'Home Screen'),
            shot('nerdybee/mobile/nerdybee-mobile-3.png', 'Camera Feature'),
            shot('nerdybee/mobile/nerdybee-mobile-4.png', 'Diagrams'),
            shot('nerdybee/mobile/nerdybee-mobile-5.png', 'Multi-Step Explanation'),
            shot('nerdybee/mobile/nerdybee-mobile-6.png', 'Writing Features'),
            shot('nerdybee/mobile/nerdybee-mobile-7.png', 'Grammar Correction'),
            shot('nerdybee/mobile/nerdybee-mobile-8.png', 'History Screen'),
            shot('nerdybee/mobile/nerdybee-mobile-9.png', 'Filter Feature'),
            shot('nerdybee/mobile/nerdybee-mobile-10.png', 'Paywall Screen'),
            shot('nerdybee/mobile/nerdybee-mobile-11.png', 'Settings Screen'),
            shot('nerdybee/mobile/nerdybee-mobile-12.png', 'Language Configuration'),
            shot('nerdybee/mobile/nerdybee-mobile-13.png', 'Onboarding Screen'),
            shot('nerdybee/mobile/nerdybee-mobile-14.png', 'Question Configuration Screen'),
            shot('nerdybee/mobile/nerdybee-mobile-feedback.png', 'Feedback Screen'),
            shot('nerdybee/mobile/nerdybee-mobile-15.png', 'Decks Screen'),
            shot('nerdybee/mobile/nerdybee-mobile-16.png', 'Flashcards Screen'),
        
        ]
    },
    {
        id: 'extension', 
        group: 'Professional experience',
        name: 'Chrome extension',
        category: 'NerdyBee / 02',
        medium: 'Browser extension',
        tools: 'React, TypeScript, Manifest V3, Mantine, Zustand, Chrome Extension APIs',
        description: `An AI-powered browser extension built with React, TypeScript and Manifest V3.
Features an interactive, draggable sidebar, screenshot-based question solving, contextual AI conversations, integrated writing tools and conversation history.
Leverages Chrome Extension APIs, context menus and background service workers to bring AI assistance directly into the user's browsing workflow.`,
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
        group: 'Professional experience',
        name: 'Website',
        category: 'NerdyBee / 03',
        medium: 'Website',
        tools: 'Next.js, React, TypeScript',
        description: `A responsive product website built with Next.js.
Features server-side rendering, SEO optimization, light and dark themes, and cross-platform product integration.`,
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
        group: 'Personal projects',
        name: 'Teacher Ai',
        category: 'AI learning platform',
        medium: 'Web application',
        tools: 'JavaScript, Node.js, Express, MongoDB, Ollama',
        description: `A full-stack, local-first learning platform built with JavaScript and an Express backend.
Authentication uses JWT with MongoDB for account data, while Ollama runs AI inference locally on the device.
Documents, summaries, quizzes, flashcards, study progress and other learning data are stored locally in the browser, so no personal or uploaded content is sent to an external server.`,
        url: 'https://github.com/Iyed-bit/TeacherAI',
        images: [
            shot('teacher-ai/teacher-ai-login.png', 'Login/Registration Page'),
            shot('teacher-ai/teacher-ai-1.png', 'Teacher Ai Light Mode'),
            shot('teacher-ai/teacher-ai-2.png', 'Teacher Ai Dark mode'),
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
        group: 'Personal projects',
        name: 'Missing People — Face Detection',
        category: 'Facial recognition system',
        medium: 'Machine Learning',
        tools: 'Python, Streamlit, InsightFace',
        description: `A facial recognition prototype built with Python, Streamlit and InsightFace.
Uses CNN-based deep learning to compare uploaded photos against a reference dataset, identifying potential matches to support missing-person searches and human review.
Displays the matched person’s information and match percentage for clear, reviewable results.`,
        url: 'https://github.com/Iyed-bit/Missing-People-Face-Detection',
        images: [
            shot('missing-people/missing-people-1.png', 'Face Recognition Interface'),
            shot('missing-people/missing-people-2.png', 'Matching Results 1'),
            shot('missing-people/missing-people-3.png', 'Matching Results 2')
        ]
    },
    {
        id: 'reaction',
        group: 'Personal projects',
        name: 'Reaction Time Tracker',
        category: 'Hardware experiment',
        medium: 'Embedded Systems Prototype',
        tools: 'Arduino, C++, Tinkercad',
        description: `An embedded systems prototype built with Arduino and C++ to measure human reaction time.
Combines hardware components, timed events and an LCD interface to display reaction results in real time.`,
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
