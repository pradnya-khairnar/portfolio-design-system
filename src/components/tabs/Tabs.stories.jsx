import Tabs from "./Tabs";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  argTypes: { tabsData: { control: "[]" } },
};

export default meta;

export const Default = {
  args: {
    tabsData: [
      {
        id: 1,
        title: "What is React?",
        content:
          "React is a popular JavaScript library for building user interfaces.",
      },
      {
        id: 2,
        title: "Why use an Accordion?",
        content:
          "Accordions optimize page real estate by hiding content until needed.",
      },
      {
        id: 3,
        title: "Is this component reusable?",
        content:
          "Yes! It dynamically loops through data maps using React props.",
      },
    ],
  },
};
