import Explorer from "./Explorer";

const meta = {
  title: "Components/Explorer",
  component: Explorer,
  tags: ["autodocs"],
  argTypes: {
    explorerData: { control: "{}" },
  },
};

export default meta;

export const Default = {
  args: {
    explorerData: {
      id: "1",
      name: "root",
      isFolder: true,
      items: [
        {
          id: "2",
          name: "src",
          isFolder: true,
          items: [
            { id: "3", name: "App.js", isFolder: false },
            { id: "4", name: "index.js", isFolder: false },
            { id: "5", name: "styles.css", isFolder: false },
          ],
        },
        {
          id: "6",
          name: "public",
          isFolder: true,
          items: [
            { id: "7", name: "index.html", isFolder: false },
            { id: "8", name: "favicon.ico", isFolder: false },
          ],
        },
        { id: "9", name: "package.json", isFolder: false },
      ],
    },
  },
};
