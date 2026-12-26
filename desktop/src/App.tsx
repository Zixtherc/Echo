import "@xyflow/react/dist/style.css";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  addEdge,
  type Node,
  type Edge,
  type Connection,
} from "@xyflow/react";


import { useState, useCallback } from "react";

import "./App.css";
import { Titlebar } from "./components/Titlebar";
import { Sidebar } from "./components/Sidebar";
import { SceneHeader } from "./components/SceneHeader";
import { Inspector } from "./components/Inspector";
import { StatusBar } from "./components/StatusBar";
import { BlockData } from "./types/blocs";

import { ActionNode } from "./components/ActionNode";


type AppNode = Node<BlockData, "actionNode">;

const nodeTypes = {
  actionNode: ActionNode,
};

const INITIAL_NODES: AppNode[] = [
  {
    id: "1",
    type: "actionNode",
    position: { x: 100, y: 100 },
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
    position: { x: 400, y: 100 },
    data: {
      id: "2",
      type: "action",
      title: "Выключить свет",
      category: "system",
      subtitle: "Закрыть Discord",
    },
  },
];

const INITIAL_EDGES: Edge[] = [
  { id: "e1-2", source: "1", target: "2" },
];



export function App() {
  const [activeTab, setActiveTab] = useState("scenes");

  const [nodes, setNodes, onNodesChange] = useNodesState<AppNode>(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);

  const [selectedId, setSelectedId] = useState<string | null>("1");

  const selectedBlock =
    nodes.find((n) => n.id === selectedId)?.data ?? null;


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
                onSave={() =>
                  console.log("Сохранение", {
                    blocks: nodes.map((n) => n.data),
                    edges,
                  })
                }
              />

              <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
                <div style={{ flex: 1, position: "relative" }}>
                  <button
                    type="button"
                    onClick={handleAddBlock}
                    style={{
                      position: "absolute",
                      top: "20px",
                      left: "20px",
                      zIndex: 10,
                      padding: "8px 14px",
                      borderRadius: "8px",
                      border: "1px solid #263044",
                      backgroundColor: "#141926",
                      color: "#e2e8f0",
                      fontSize: "12px",
                      fontWeight: 500,
                      cursor: "pointer",
                    }}
                  >
                    + Добавить блок
                  </button>

                 <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    nodeTypes={nodeTypes}
                    onNodeClick={(_, node) => setSelectedId(node.id)}
                    onPaneClick={() => setSelectedId(null)}
                    fitView
                  >
                    <Background
                      variant={BackgroundVariant.Dots}
                      gap={22}
                      size={1.25}
                      color="#1e2638"
                    />
                  </ReactFlow>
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
              Выбран раздел:{" "}
              <strong style={{ color: "#f8fafc" }}>{activeTab}</strong>
            </div>
          )}
        </main>
      </div>

     <StatusBar isListening={false} lastPhrase="" />
    </div>
  );
}

export default App;
