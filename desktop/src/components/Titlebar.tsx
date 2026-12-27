import "../styles/Titlebar.css";
import { getCurrentWindow } from "@tauri-apps/api/window";

export function Titlebar() {
  const appWindow = getCurrentWindow();

  return (
    <div data-tauri-drag-region className="titlebar">
      <div className="titlebar__controls">
        <button
          type="button"
          onClick={() => appWindow.minimize()}
          className="titlebar__btn titlebar__btn--minimize"
          title="Свернуть"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M2 7H12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => appWindow.toggleMaximize()}
          className="titlebar__btn titlebar__btn--maximize"
          title="Развернуть"
        >
          <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
            <rect
              x="2"
              y="2"
              width="10"
              height="10"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => appWindow.close()}
          className="titlebar__btn titlebar__btn--close"
          title="Закрыть"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M2.5 2.5L11.5 11.5M11.5 2.5L2.5 11.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
