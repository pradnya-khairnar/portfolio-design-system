import { useState } from "react";
import "./Explorer.css"; // Import the new styles

function Explorer({ explorerData }) {
  const [expand, setExpand] = useState(false);
  const isFolder = explorerData?.isFolder;

  return (
    <div className="explorer-container">
      {/* Main folder/file row */}
      <div
        className="explorer-item"
        onClick={() => isFolder && setExpand(!expand)}
      >
        <span className="item-icon">{isFolder ? "📁" : "📄"}</span>
        <span className="item-name">{explorerData?.name}</span>

        {/* Modern rotating arrow indicator */}
        {isFolder && (
          <span className={`expand-arrow ${expand ? "open" : ""}`}>▶</span>
        )}
      </div>

      {/* Children files/folders */}
      {expand && explorerData?.items && (
        <div className="explorer-children">
          {explorerData.items.map((item) => (
            <Explorer key={item.id} explorerData={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Explorer;

