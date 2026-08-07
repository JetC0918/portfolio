// Shared project data - single source of truth
const base = import.meta.env.BASE_URL;

export const projects = [
    {
        title: 'Codio Live',
        description: 'Run real-time collaborative coding sessions in your browser with AI Assistant.',
        tags: ['Tool'],
        displayTags: ['AI', 'Collaboration'],
        link: 'https://mock-interview-hub.onrender.com/',
        image: `${base}Codiolive.webp`
    }
];
