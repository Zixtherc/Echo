interface StatusBarProps {
  isListening: boolean;
  lastPhrase: string;
}

export function StatusBar({ isListening, lastPhrase }: StatusBarProps) {
  return (
    <footer
      style={{
        height: "28px",
        backgroundColor: "#090c11",
        borderTop: "1px solid #1e2433",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 16px",
        fontSize: "11px",
        color: "#64748b",
        flexShrink: 0,
        userSelect: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            backgroundColor: isListening ? "#34d399" : "#64748b",
            boxShadow: isListening ? "0 0 6px rgba(52, 211, 153, 0.5)" : "none",
          }}
        />
        <span style={{ color: isListening ? "#94a3b8" : "#64748b" }}>
          {isListening ? "Слушаю" : "Пауза"}
        </span>
        <span>•</span>
        <span>
          последняя фраза:{" "}
          <span style={{ color: "#cbd5e1" }}>«{lastPhrase}»</span>
        </span>
      </div>

      <div style={{ color: "#475569" }}>
        Колесо мыши — масштаб • тяни сокет, чтобы соединить
      </div>
    </footer>
  );
}
