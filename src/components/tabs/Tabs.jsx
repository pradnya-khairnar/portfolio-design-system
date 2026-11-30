import { useState } from "react";

export default function Tabs({ tabsData }) {
  const [activeTabId, setActiveTabId] = useState(tabsData[0].id);
  const [content, setContent] = useState(tabsData[0].content);

  function setActiveTab(item) {
    setActiveTabId(item.id);
    setContent(item.content);
  }

  return (
    <div>
      <div className="flex gap-2 border border-border bg-surface rounded-card p-1.5 shadow-sm">
        {tabsData.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveTab(item)}
            className={`px-(--padding-control-x) py-2 rounded-md font-semibold cursor-pointer transition-all duration-(--duration-base) ${activeTabId === item.id ? "bg-primary text-on-primary shadow-md" : "text-body hover:bg-primary-soft hover:text-primary-hover"}`}
          >
            {item.title}
          </div>
        ))}
      </div>

      <div className="mt-3 border border-border border-l-(length:--border-width-accent) border-l-primary bg-surface rounded-card p-(--padding-control-x) text-body shadow-md">{content}</div>
    </div>
  );
}