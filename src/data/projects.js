// Shared project data - single source of truth
const base = import.meta.env.BASE_URL;

export const projects = [
    {
        title: 'Codio Live',
        description: 'Run real-time collaborative coding sessions in your browser with an AI assistant.',
        tags: ['AI', 'Tools'],
        displayTags: ['AI', 'Collaboration'],
        link: 'https://mock-interview-hub.onrender.com/',
        github: 'https://github.com/JetC0918/mock-interview-hub',
        image: `${base}Codiolive.webp`
    },
    {
        title: 'Sakina',
        description: 'An AI wellness companion that detects emotional exhaustion and offers timely support.',
        tags: ['AI', 'Wellness'],
        displayTags: ['AI', 'Wellness'],
        link: 'https://sakina-app.onrender.com/',
        github: 'https://github.com/JetC0918/sakina-01',
        image: `${base}Sakina.webp`
    },
    {
        title: 'Resume Builder',
        description: 'Build, preview, and export polished resumes in a private browser workspace.',
        tags: ['Tools'],
        displayTags: ['Productivity', 'Career'],
        link: 'https://resume-builder.jetnyee.my/',
        github: 'https://github.com/JetC0918/resume-builder',
        image: `${base}ResumeBuilder.webp`
    },
    {
        title: 'HotFeed',
        description: 'Browse hot and new posts from any subreddit in a focused, noise-free reader.',
        tags: ['Tools'],
        displayTags: ['Reddit', 'Discovery'],
        link: 'https://hot-feed.jetnyee.my/',
        github: 'https://github.com/JetC0918/hot-feed',
        image: `${base}HotFeed.webp`
    }
];

export const projectFilters = ['All', ...new Set(projects.flatMap((project) => project.tags))];
