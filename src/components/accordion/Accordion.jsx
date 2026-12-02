import { useState } from "react";

export default function Accordion({ accordionData }) {
  const [activeId, setActiveId] = useState(null);

  function toggleAccordion(id) {
    setActiveId(activeId === id ? null : id);
  }

  return (
    <>
      {accordionData.map((item) => (
        <div key={item.id} className="mb-3">
          <div
            onClick={() => toggleAccordion(item.id)}
            className={`${activeId === item.id ? "bg-primary-soft text-primary-hover border-l-4 border-l-primary shadow-md" : "bg-surface text-heading hover:bg-page shadow-sm"} relative z-10 w-full flex justify-between items-center border border-border rounded-2xl px-5 py-3 font-semibold cursor-pointer transition-all duration-300`}
          >
            <span>{item.title}</span>
            <span className="text-primary">{activeId === item.id ? "−" : "+"}</span>
          </div>
          {activeId === item.id && (
            <div className="-mt-4 border border-border bg-page rounded-b-2xl px-5 pb-5 pt-9 text-body shadow-sm">{item.content}</div>
          )}
        </div>
      ))}
    </>
  );
}