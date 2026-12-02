import Timeline from "./timeline/Timeline";

const BriefcaseIcon = () => (
    <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
);

export default {
    title: 'Components/Timeline',
    component: Timeline,
    tags: ['autodocs'],
};

export const Default = {
    args: {
        title: 'Work',
        icon: <BriefcaseIcon />,
        timelineData: [
            {
                id: 1,
                period: '2021 — Present',
                role: 'Senior Frontend Engineer',
                company: 'Lumen Inc.',
                location: 'Remote',
                description:
                    'Leading frontend architecture and shared design systems, owning UI performance, accessibility, and scalable component delivery.',
            },
            {
                id: 2,
                period: '2018 — 2021',
                role: 'Frontend Engineer',
                company: 'Northwind Studio',
                location: 'Pune',
                description:
                    'Built responsive web applications and interactive product interfaces, bridging design systems and production engineering.',
            },
            {
                id: 3,
                period: '2016 — 2018',
                role: 'UI Developer',
                company: 'Atlas Agency',
                location: 'Pune',
                description:
                    'Crafted clean, accessible interfaces and reusable UI patterns across product and marketing platforms.',
            },
        ],
    },
};