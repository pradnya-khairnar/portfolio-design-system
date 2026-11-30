import "../src/index.css";

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "page",
      values: [{ name: "page", value: "#f8fafc" }],
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
};

export const globalTypes = {
  theme: {
    name: "Theme",
    toolbar: {
      icon: "circlehollow",
      items: ["light", "dark"],
      dynamicTitle: true,
    },
  },
};

export const initialGlobals = { theme: "light" };

export const decorators = [
  (Story, context) => {
    document.documentElement.setAttribute("data-theme", context.globals.theme);
    return <Story />;
  },
];
export default preview;
