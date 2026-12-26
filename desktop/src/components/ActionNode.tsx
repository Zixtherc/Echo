import { Handle, Position } from "@xyflow/react";
import type { NodeProps, Node } from "@xyflow/react";
import type { BlockData, BlockCategory } from "../types/blocs";

type CustomActionNode = Node<BlockData, "actionNode">;

const CATEGORY_COLORS: Record<
  BlockCategory,
  { headerBg: string; headerText: string; border: string }
> = {
  trigger: { headerBg: "#16302b", headerText: "#34d399", border: "#234e46" },
  media: { headerBg: "#251d3a", headerText: "#a78bfa", border: "#3b2e5e" },
  system: { headerBg: "#17253b", headerText: "#60a5fa", border: "#263d61" },
  delay: { headerBg: "#2c2219", headerText: "#fb923c", border: "#4a3828" },
  danger: { headerBg: "#2e191e", headerText: "#f87171", border: "#4d2831" },
};

export function ActionNode({ data, selected }: NodeProps<CustomActionNode>) {
  const theme = CATEGORY_COLORS[data.category] ?? CATEGORY_COLORS.system;

  return (
    <div
      style={{
        position: "relative",
        minWidth: "180px",
        backgroundColor: "#141926",
        borderRadius: "10px",
        border: selected ? "1.5px solid #f8fafc" : `1px solid ${theme.border}`,
        boxShadow: selected
          ? "0 0 0 3px rgba(96, 165, 250, 0.25)"
          : "0 4px 12px rgba(0, 0, 0, 0.35)",
        overflow: "visible",
        transition: "border-color 0.15s ease, box-shadow 0.15s ease",
      }}
    >
      {!data.isTrigger && (
        <Handle
          type="target"
          position={Position.Left}
          style={{
            width: "10px",
            height: "10px",
            backgroundColor: "#64748b",
            border: "2px solid #0b0e14",
            left: "-5px",
          }}
        />
      )}

      <div
        style={{
          backgroundColor: theme.headerBg,
          color: theme.headerText,
          padding: "7px 12px",
          fontSize: "12px",
          fontWeight: 600,
          borderTopLeftRadius: "9px",
          borderTopRightRadius: "9px",
          borderBottom: `1px solid ${theme.border}`,
        }}
      >
        {data.title}
      </div>

      <div
        style={{
          padding: "10px 12px",
          fontSize: "12px",
          color: "#cbd5e1",
        }}
      >
        {data.category === "delay" ? `${data.delaySec ?? 0} сек` : data.subtitle}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        style={{
          width: "10px",
          height: "10px",
          backgroundColor: theme.headerText,
          border: "2px solid #0b0e14",
          right: "-5px",
        }}
      />
    </div>
  );
}
