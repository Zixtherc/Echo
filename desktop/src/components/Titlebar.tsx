import { getCurrentWindow } from "@tauri-apps/api/window";

export function Titlebar() {
  const appWindow = getCurrentWindow();

  return (
    <div
      data-tauri-drag-region
      style={{
        height: "36px",
        backgroundColor: "#0d1017",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: "14px",
        userSelect: "none",
        borderBottom: "1px solid #1e2433",
      }}
    >
      <div
        data-tauri-drag-region
        style={{ fontSize: "13px", color: "#64748b", fontWeight: 500 }}
      >
        Echo Studio
      </div>

      <div style={{ display: "flex", height: "100%" }}>
        <button
          onClick={() => appWindow.minimize()}
          style={btnStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#38435d";
            e.currentTarget.style.color = "#bcc7f6";
            }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "#94a3b8";
          }}
          title="Свернуть"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <button
          onClick={() => appWindow.toggleMaximize()}
          style={btnStyle}
          
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#39305C";
            e.currentTarget.style.color = "#C4B5FD";
            }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "#94a3b8";
          }}
          title="Развернуть"
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <rect x="2" y="2" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        <button
          onClick={() => appWindow.close()}
          style={btnStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#E5486D";
            e.currentTarget.style.color = "#FFFFFF";
            }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "#94a3b8";
          }}
          title="Закрыть"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  width: "48px",
  height: "100%",
  border: "none",
  background: "transparent",
  color: "#94a3b8",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "background-color 0.9s cubic-bezier(0.22, 1, 0.36, 1), color 0.4s cubic-bezier(0.22, 1, 0.36, 1), transform 0.3s ease-out",
};
