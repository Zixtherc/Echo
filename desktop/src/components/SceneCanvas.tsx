import "../styles/SceneCanvas.css";
import { ActionNode } from "./ActionNode";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  type Node,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
} from "@xyflow/react";
import { BlockData } from "../types/blocs";

export type AppNode = Node<BlockData, "actionNode">;

const nodeTypes = { actionNode: ActionNode };

interface SceneCanvasProps {
  nodes: AppNode[];
  edges: Edge[];
  onNodesChange: OnNodesChange<AppNode>;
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
    <div className="scene-canvas">
      <button
        type="button"
        onClick={onAddNode}
        className="scene-canvas__add-btn"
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
