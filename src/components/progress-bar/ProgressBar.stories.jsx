import ProgressBar from "./ProgressBar";

const meta = {
  title: "Components/ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  argTypes: {
    value: { control: "number" },
    max: { control: "number" },
    color: { control: "number" },
  },
};

export default meta;

export const Default = {
  args: {
    value: 70,
    color: "#10b981",
  },
};
