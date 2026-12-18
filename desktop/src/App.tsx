import { useState } from "react";
import "./App.css";
import { Titlebar } from "./components/Titlebar";
import { Sidebar } from "./components/Sidebar";
import { SceneHeader } from "./components/SceneHeader";
import { Inspector } from "./components/Inspector";
import { BlockData } from "./types/blocs";

export function App() {
  const [activeTab, setActiveTab] = useState("scenes");

  const [blocks, setBlocks] = useState<BlockData[]>([
    { id: "1", type: "voice", title: "Сказать привет", delaySec: 2, cancelable: true },
    { id: "2", type: "action", title: "Выключить свет" },
  ]);

  const [selectedId, setSelectedId] = useState<string | null>("1");

  const selectedBlock = blocks.find((b) => b.id === selectedId) ?? null;

  const handleUpdateBlock = (updated: BlockData) => {
    setBlocks((prev) =>
      prev.map((block) => (block.id === updated.id ? updated : block))
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Titlebar />

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

        <main
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#0b0e14",
            color: "#64748b",
            fontSize: "14px",
            overflow: "hidden",
          }}
        >
          {activeTab === "scenes" && (
            <>
              <SceneHeader
                sceneName="Готовлюсь ко сну"
                onTestVoice={() => console.log("Тест голоса")}
                onSave={() => console.log("Сохранение", blocks)}
              />

              <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
                <div
                  className="canvas-dots"
                  style={{
                    flex: 1,
                    padding: "20px",
                    overflowY: "auto",
                    position: "relative",
                  }}
                >
                  <button
                    type="button"
                    style={{
                      padding: "8px 14px",
                      borderRadius: "8px",
                      border: "1px solid #263044",
                      backgroundColor: "#141926",
                      color: "#e2e8f0",
                      fontSize: "12px",
                      fontWeight: 500,
                      cursor: "pointer",
                      marginBottom: "16px",
                    }}
                  >
                    + Добавить блок
                  </button>

                  {blocks.map((block) => (
                    <div
                      key={block.id}
                      onClick={() => setSelectedId(block.id)}
                      style={{
                        maxWidth: "240px",
                        padding: "12px 14px",
                        marginBottom: "10px",
                        borderRadius: "10px",
                        cursor: "pointer",
                        backgroundColor: "#141926",
                        border:
                          block.id === selectedId
                            ? "1px solid #60a5fa"
                            : "1px solid #263044",
                        color: "#f8fafc",
                        fontSize: "13px",
                        fontWeight: 500,
                      }}
                    >
                      {block.title}
                    </div>
                  ))}
                </div>

                <aside
                  style={{
                    width: "280px",
                    backgroundColor: "#0e121b",
                    borderLeft: "1px solid #1e2433",
                    padding: "20px 18px",
                    flexShrink: 0,
                  }}
                >
                  <Inspector
                    selectedBlock={selectedBlock}
                    onChange={handleUpdateBlock}
                  />
                </aside>
              </div>
            </>
          )}

          {activeTab !== "scenes" && (
            <div style={{ padding: "24px" }}>
              Выбран раздел: <strong style={{ color: "#f8fafc" }}>{activeTab}</strong>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
