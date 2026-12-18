import { BlockData } from "../types/blocs";

interface BlockEditorProps {
  selectedBlock: BlockData | null;
  onChange: (update: BlockData) => void;
}

export function Inspector({ selectedBlock, onChange }: BlockEditorProps) {
  if (!selectedBlock) {
    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#475569",
          fontSize: "13px",
          textAlign: "center",
          padding: "20px",
        }}
      >
        Выбери блок на холсте для настройки
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div style={{ borderBottom: "1px solid #1e2433", paddingBottom: "14px" }}>
        <div
          style={{
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: "#64748b",
            marginBottom: "4px",
          }}
        >
          Выбранный блок
        </div>
        <div style={{ fontSize: "16px", fontWeight: 600, color: "#f8fafc" }}>
          {selectedBlock.title || "Без названия"}
        </div>
      </div>

      <div style={fieldGroupStyle}>
        <label style={labelStyle}>Название</label>
        <input
          type="text"
          value={selectedBlock.title}
          onChange={(e) => onChange({ ...selectedBlock, title: e.target.value })}
          style={inputStyle}
        />
      </div>

      <div style={fieldGroupStyle}>
        <label style={labelStyle}>Время, секунд</label>
        <input
          type="number"
          min={0}
          value={selectedBlock.delaySec ?? 0}
          onChange={(e) =>
            onChange({ ...selectedBlock, delaySec: Number(e.target.value) })
          }
          style={inputStyle}
        />
      </div>

      <label
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "13px",
          color: "#cbd5e1",
          cursor: "pointer",
          padding: "10px 12px",
          borderRadius: "8px",
          backgroundColor: "#141926",
          border: "1px solid #1e2638",
          userSelect: "none",
        }}
      >
        <input
          type="checkbox"
          checked={Boolean(selectedBlock.cancelable)}
          onChange={(e) =>
            onChange({ ...selectedBlock, cancelable: e.target.checked })
          }
          style={{ display: "none" }}
        />

        <span
          style={{
            width: "16px",
            height: "16px",
            borderRadius: "5px",
            border: selectedBlock.cancelable
              ? "1px solid #f87171"
              : "1px solid #334155",
            backgroundColor: selectedBlock.cancelable ? "#f87171" : "#0b0e14",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "all 0.15s ease",
          }}
        >
          {selectedBlock.cancelable && (
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <path
                d="M2.5 6L5 8.5L9.5 3.5"
                stroke="#0b0e14"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>

        Можно отменить голосом
      </label>


      <p style={{ fontSize: "11px", color: "#64748b", lineHeight: "1.5" }}>
        Скажи «отмени команду», пока идёт отсчёт времени.
      </p>
    </div>
  );
}

const fieldGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "#94a3b8",
  fontWeight: 500,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "9px 12px",
  borderRadius: "8px",
  border: "1px solid #263044",
  backgroundColor: "#141926",
  color: "#f8fafc",
  fontSize: "13px",
  outline: "none",
};
