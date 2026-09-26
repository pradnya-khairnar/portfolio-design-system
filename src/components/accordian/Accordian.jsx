import { useState } from "react";

export default function Accordian({ accordionData }) {
  const [activeId, setActiveId] = useState(null);

  function toggleAccordian(id) {
    setActiveId(activeId === id ? null : id);
  }

  return (
    <>
      {accordionData.map((item) => (
        <div key={item.id}>
          <div
            onClick={() => toggleAccordian(item.id)}
            className="w-full flex justify-between border border-slate-800 p-2"
          >
            <span>{item.title}</span>
            <span>{activeId === item.id ? "−" : "+"}</span>
          </div>
          {activeId === item.id && (
            <div className="border border-slate-800 p-5">{item.content}</div>
          )}
        </div>
      ))}
    </>
  );
}
