interface SceneHeaderProps {
  sceneName: string;
  onTestVoice: () => void;
  onSave: () => void;
}

export function SceneHeader({ sceneName, onTestVoice, onSave }: SceneHeaderProps) {
  return (
    <header
      style={{
        height: "68px",
        padding: "0 24px",
        borderBottom: "1px solid #1e2433",
        backgroundColor: "#0b0e14",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
        <span style={{ fontSize: "12px", color: "#64748b", fontWeight: 400 }}>
          Сцены /
        </span>
        <h1
          style={{
            fontSize: "17px",
            fontWeight: 600,
            color: "#f8fafc",
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          {sceneName}
        </h1>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          type="button"
          onClick={onTestVoice}
          style={{
            padding: "8px 14px",
            borderRadius: "8px",
            border: "1px solid #263044",
            backgroundColor: "#141926",
            color: "#e2e8f0",
            fontSize: "12px",
            fontWeight: 500,
            cursor: "pointer",
            transition: "background-color 0.15s ease, border-color 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#1c2436";
            e.currentTarget.style.borderColor = "#364461";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#141926";
            e.currentTarget.style.borderColor = "#263044";
          }}
        >
          Проверить голосом
        </button>

        <button
          type="button"
          onClick={onSave}
          style={{
            padding: "8px 18px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#7aa2f7",
            color: "#0b0e14",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
            transition: "background-color 0.15s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#8fb3ff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#7aa2f7";
          }}
        >
          Сохранить
        </button>
      </div>
    </header>
  );
}
