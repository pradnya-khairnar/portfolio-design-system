import Accordion from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  argTypes: { accordionData: { control: "[]" } },
};

export default meta;

export const Default = {
  args: {
    accordionData: [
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
