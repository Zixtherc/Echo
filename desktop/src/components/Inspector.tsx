import "../styles/Inspector.css";
import { BlockData, BlockCategory } from "../types/blocs";

interface BlockEditorProps {
  selectedBlock: BlockData | null;
  onChange: (update: BlockData) => void;
}

const CATEGORIES: { value: BlockCategory; label: string }[] = [
  { value: "trigger", label: "Триггер (зелёный)" },
  { value: "system", label: "Система (синий)" },
  { value: "media", label: "Медиа (фиолетовый)" },
  { value: "delay", label: "Задержка (оранжевый)" },
  { value: "danger", label: "Опасное действие (красный)" },
];

export function Inspector({ selectedBlock, onChange }: BlockEditorProps) {
  if (!selectedBlock) {
    return (
      <div className="inspector-empty">
        Выбери блок на холсте для настройки
      </div>
    );
  }

  return (
    <div className="inspector">
      <div className="inspector__header">
        <div className="inspector__subtitle">Выбранный блок</div>
        <div className="inspector__title">
          {selectedBlock.title || "Без названия"}
        </div>
      </div>

      <div className="inspector__field">
        <label className="inspector__label">Название</label>
        <input
          type="text"
          value={selectedBlock.title}
          onChange={(e) => onChange({ ...selectedBlock, title: e.target.value })}
          className="inspector__input"
        />
      </div>

      <div className="inspector__field">
        <label className="inspector__label">Описание / команда</label>
        <input
          type="text"
          placeholder="Например: Закрыть Discord"
          value={selectedBlock.subtitle ?? ""}
          onChange={(e) =>
            onChange({ ...selectedBlock, subtitle: e.target.value })
          }
          className="inspector__input"
        />
      </div>

      <div className="inspector__field">
        <label className="inspector__label">Категория</label>
        <select
          value={selectedBlock.category}
          onChange={(e) =>
            onChange({
              ...selectedBlock,
              category: e.target.value as BlockCategory,
            })
          }
          className="inspector__select"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <div className="inspector__field">
        <label className="inspector__label">Время, секунд</label>
        <input
          type="number"
          min={0}
          value={selectedBlock.delaySec ?? 0}
          onChange={(e) =>
            onChange({ ...selectedBlock, delaySec: Number(e.target.value) })
          }
          className="inspector__input"
        />
      </div>

      <label className="inspector__checkbox-card">
        <input
          type="checkbox"
          checked={Boolean(selectedBlock.cancelable)}
          onChange={(e) =>
            onChange({ ...selectedBlock, cancelable: e.target.checked })
          }
          className="inspector__checkbox-input"
        />

        <span
          className={`inspector__checkbox-box ${
            selectedBlock.cancelable ? "inspector__checkbox-box--checked" : ""
          }`.trim()}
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

      <p className="inspector__hint">
        Скажи «отмени команду», пока идёт отсчёт времени.
      </p>
    </div>
  );
}
