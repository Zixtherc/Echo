import "../styles/Sidebar.css";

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
    <aside className="sidebar">
      <div>
        <div className="sidebar__logo">
          <span className="sidebar__logo-primary">Echo </span>
          <span className="sidebar__logo-accent">Studio</span>
        </div>

        <nav className="sidebar__nav">
          {MENU_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`sidebar__nav-btn ${
                  isActive ? "sidebar__nav-btn--active" : ""
                }`.trim()}
              >
                <span className="sidebar__nav-dot" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar__node-card">
        <div className="sidebar__node-title">Echo Node</div>
        <div
          className={`sidebar__node-status ${
            isNodeConnected ? "sidebar__node-status--connected" : ""
          }`.trim()}
        >
          <span className="sidebar__node-dot" />
          {isNodeConnected ? "подключена" : "не в сети"}
        </div>
      </div>
    </aside>
  );
}
