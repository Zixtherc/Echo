import "../styles/sceneHeader.css";

interface SceneHeaderProps {
  sceneName: string;
  onTestVoice: () => void;
  onSave: () => void;
}

export function SceneHeader({ sceneName, onTestVoice, onSave }: SceneHeaderProps) {
  return (
    <header className="scene-header">
      <div className="scene-header__info">
        <span className="scene-header__breadcrumb">Сцены /</span>
        <h1 className="scene-header__title">{sceneName}</h1>
      </div>

      <div className="scene-header__actions">
        <button
          type="button"
          onClick={onTestVoice}
          className="scene-header__btn scene-header__btn--secondary"
        >
          Проверить голосом
        </button>

        <button
          type="button"
          onClick={onSave}
          className="scene-header__btn scene-header__btn--primary"
        >
          Сохранить
        </button>
      </div>
    </header>
  );
}
