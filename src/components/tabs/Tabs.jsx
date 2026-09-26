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
      <div className="flex border border-slate-800">
        {tabsData.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveTab(item)}
            className={`border border-slate-800 p-2 ${activeTabId === item.id ? "bg-slate-900/85 text-slate-100" : ""}`}
          >
            {item.title}
          </div>
        ))}
      </div>

      <div className="border border-slate-800 p-5">{content}</div>
    </div>
  );
}
