import "../styles/ActionNode.css";

import { Handle, Position } from "@xyflow/react";
import type { NodeProps, Node } from "@xyflow/react";
import type { BlockData } from "../types/blocs";

type CustomActionNode = Node<BlockData, "actionNode">;

export function ActionNode({ data, selected }: NodeProps<CustomActionNode>) {
  const categoryClass = `action-node--${data.category ?? "system"}`;
  const selectedClass = selected ? "action-node--selected" : "";

  return (
    <div className={`action-node ${categoryClass} ${selectedClass}`.trim()}>
      {!data.isTrigger && (
        <Handle
          type="target"
          position={Position.Left}
          className="action-node__handle action-node__handle--target"
        />
      )}

      <div className="action-node__header">{data.title}</div>

      <div className="action-node__body">
        {data.category === "delay" ? `${data.delaySec ?? 0} сек` : data.subtitle}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="action-node__handle action-node__handle--source"
      />
    </div>
  );
}
