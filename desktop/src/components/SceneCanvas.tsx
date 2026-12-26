import { ActionNode } from "./ActionNode";

import {
  ReactFlow,
  Background,
  BackgroundVariant,
} from "@xyflow/react";

import type {
  Node,
  Edge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
} from "@xyflow/react";

const nodeTypes = { actionNode: ActionNode };

interface SceneCanvasProps {
  nodes: Node[];
  edges: Edge[];
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  onSelectNode: (id: string | null) => void;
  onAddNode: () => void;
}

export function SceneCanvas({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onSelectNode,
  onAddNode,
}: SceneCanvasProps) {
  return (
    <div style={{ flex: 1, position: "relative", height: "100%" }}>
      <button type="button" onClick={onAddNode}>
        + Добавить блок
      </button>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onNodeClick={(_, node) => onSelectNode(node.id)}
        onPaneClick={() => onSelectNode(null)}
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
  );
}