import { BentoCard } from "./BentoCard";

const meta = {
  title: "Components/BentoCard",
  component: BentoCard,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    subtitle: { control: "text" },
    className: { control: "text" },
  },
};

export default meta;

export const Default = {
  args: {
    title: "Senior Frontend Engineer",
    className:'w-full',
    children: (
      <p className="text-sm text-slate-400">
        9.5+ years of experience building scalable enterprise web applications
        across financial and insurance domains.
      </p>
    ),
  },
};

export const WithSubtitle = {
  args: {
    title: "Angular 17 Migration",
    subtitle: "Enterprise Architecture",
    className:'w-1/2',
    children: (
      <p className="text-sm text-slate-400">
        Owned end-to-end migration strategy for a 60+ component production
        codebase, boosting build speeds.
      </p>
    ),
  },
};

export const InteractiveProjectCard = {
  args: {
    title: "QuizArena",
    subtitle: "React & Vite",
    className:'w-2/3',
    onClick: () => alert("Navigating to GitHub repository..."),
    children: (
      <div className="flex items-center justify-between mt-2">
        <span className="text-xs bg-indigo-500/10 text-indigo-400 px-2.5 py-1 rounded-full border border-indigo-500/20">
          Live Repository
        </span>
        <span className="text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
          Explore &rarr;
        </span>
      </div>
    ),
  },
};
