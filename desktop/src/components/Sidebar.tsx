interface SidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  isNodeConnected?: boolean;
}

const MENU_ITEMS = [
  { id: "scenes", label: "Сцены" },
  { id: "commands", label: "Команды" },
  { id: "devices", label: "Устройства" },
  { id: "profiles", label: "Профили" },
  { id: "settings", label: "Настройки" },
];

export function Sidebar({
  activeTab,
  onSelectTab,
  isNodeConnected = true,
}: SidebarProps) {
  return (
    <aside
      style={{
        width: "210px",
        backgroundColor: "#0e121b",
        borderRight: "1px solid #1e2433",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "16px 12px",
        userSelect: "none",
      }}
    >
      <div>
        <div
          style={{
            fontSize: "17px",
            fontWeight: 700,
            padding: "4px 10px 20px",
            letterSpacing: "-0.02em",
          }}
        >
          <span style={{ color: "#f8fafc" }}>Echo </span>
          <span style={{ color: "#60a5fa" }}>Studio</span>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {MENU_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "9px 12px",
                  borderRadius: "8px",
                  border: isActive ? "1px solid #2e3b55" : "1px solid transparent",
                  backgroundColor: isActive ? "#182032" : "transparent",
                  color: isActive ? "#f8fafc" : "#64748b",
                  fontSize: "13px",
                  fontWeight: isActive ? 500 : 400,
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.15s ease",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: isActive ? "#60a5fa" : "#334155",
                  }}
                />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Заглушка */}
      <div
        style={{
          backgroundColor: "#141926",
          border: "1px solid #1e2638",
          borderRadius: "10px",
          padding: "10px 12px",
        }}
      >
        <div style={{ fontSize: "12px", fontWeight: 600, color: "#e2e8f0" }}>
          Echo Node
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "4px",
            fontSize: "11px",
            color: isNodeConnected ? "#38bdf8" : "#f87171",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: isNodeConnected ? "#38bdf8" : "#f87171",
            }}
          />
          {isNodeConnected ? "подключена" : "не в сети"}
        </div>
      </div>
    </aside>
  );
}
