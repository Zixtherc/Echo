import "../styles/StatusBar.css";

interface StatusBarProps {
  isListening: boolean;
  lastPhrase: string;
}

export function StatusBar({ isListening, lastPhrase }: StatusBarProps) {
  return (
    <footer
      className={`status-bar ${
        isListening ? "status-bar--listening" : ""
      }`.trim()}
    >
      <div className="status-bar__left">
        <span className="status-bar__dot" />
        <span className="status-bar__state">
          {isListening ? "Слушаю" : "Пауза"}
        </span>
        <span>•</span>
        <span>
          последняя фраза:{" "}
          <span className="status-bar__phrase">«{lastPhrase}»</span>
        </span>
      </div>

      <div className="status-bar__hint">
        Колесо мыши — масштаб • тяни сокет, чтобы соединить
      </div>
    </footer>
  );
}
