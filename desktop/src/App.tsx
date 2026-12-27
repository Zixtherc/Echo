import "@xyflow/react/dist/style.css";

import {
  useNodesState,
  useEdgesState,
  addEdge,
  type Edge,
  type Connection,
} from "@xyflow/react";

import { useState, useCallback } from "react";

import "./App.css";
import { Titlebar } from "./components/Titlebar";
import { Sidebar } from "./components/Sidebar";
import { SceneHeader } from "./components/SceneHeader";
import { SceneCanvas, type AppNode } from "./components/SceneCanvas";
import { Inspector } from "./components/Inspector";
import { StatusBar } from "./components/StatusBar";
import { BlockData } from "./types/blocs";

const INITIAL_NODES: AppNode[] = [
  {
    id: "1",
    type: "actionNode",
    position: { x: 80, y: 120 },
    data: {
      id: "1",
      type: "voice",
      title: "Сказать привет",
      category: "trigger",
      subtitle: "Готовлюсь ко сну",
      isTrigger: true,
      delaySec: 2,
      cancelable: true,
    },
  },
  {
    id: "2",
    type: "actionNode",
    position: { x: 380, y: 120 },
    data: {
      id: "2",
      type: "action",
      title: "Выключить свет",
      category: "system",
      subtitle: "Закрыть Discord",
    },
  },
  {
    id: "3",
    type: "actionNode",
    position: { x: 680, y: 120 },
    data: {
      id: "3",
      type: "action",
      title: "Поставить будильник",
      category: "system",
      subtitle: "На 08:00 утра",
      delaySec: 1,
    },
  },
];

const INITIAL_EDGES: Edge[] = [
  { id: "e1-2", source: "1", target: "2" },
  { id: "e2-3", source: "2", target: "3" },
];

export function App() {
  const [activeTab, setActiveTab] = useState("scenes");
  const [nodes, setNodes, onNodesChange] = useNodesState<AppNode>(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);
  const [selectedId, setSelectedId] = useState<string | null>("1");

  const selectedBlock = nodes.find((n) => n.id === selectedId)?.data ?? null;

  const handleUpdateBlock = (updated: BlockData) => {
    setNodes((prev) =>
      prev.map((node) =>
        node.id === updated.id ? { ...node, data: updated } : node
      )
    );
  };

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge(connection, eds));
    },
    [setEdges]
  );

  const handleAddBlock = () => {
    const newId = String(Date.now());
    const newNode: AppNode = {
      id: newId,
      type: "actionNode",
      position: { x: 250, y: 250 },
      data: {
        id: newId,
        type: "action",
        title: "Новый блок",
        category: "system",
      },
    };
    setNodes((prev) => [...prev, newNode]);
    setSelectedId(newId);
  };

  return (
    <div className="app-layout">
      <Titlebar />

      <div className="app-body">
        <Sidebar activeTab={activeTab} onSelectTab={setActiveTab} />

        <main className="app-main">
          {activeTab === "scenes" && (
            <>
              <SceneHeader
                sceneName="Готовлюсь ко сну"
                onTestVoice={() => console.log("Тест голоса")}
                onSave={() =>
                  console.log("Сохранение", {
                    blocks: nodes.map((n) => n.data),
                    edges,
                  })
                }
              />

              <div className="scene-workspace">
                <SceneCanvas
                  nodes={nodes}
                  edges={edges}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  onConnect={onConnect}
                  onSelectNode={setSelectedId}
                  onAddNode={handleAddBlock}
                />

                <aside className="inspector-sidebar">
                  <Inspector
                    selectedBlock={selectedBlock}
                    onChange={handleUpdateBlock}
                  />
                </aside>
              </div>
            </>
          )}

          {activeTab !== "scenes" && (
            <div className="placeholder-tab">
              Выбран раздел:{" "}
              <strong className="placeholder-tab__title">{activeTab}</strong>
            </div>
          )}
        </main>
      </div>

      <StatusBar isListening={false} lastPhrase="" />
    </div>
  );
}

export default App;
