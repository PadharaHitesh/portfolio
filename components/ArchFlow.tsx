"use client";

import { useMemo } from "react";
import { ReactFlow, Background, Handle, Position, MarkerType, type Edge, type Node, type NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import type { Architecture, ArchNode } from "@/content/architectures";

type Data = { node: ArchNode; selected: boolean };

function SystemNode({ data }: NodeProps<Node<Data>>) {
  return (
    <div className={`arch-node arch-${data.node.kind}${data.selected ? " arch-node-selected" : ""}`}>
      <Handle type="target" position={Position.Left} className="arch-handle" />
      <Handle type="target" position={Position.Top} id="t" className="arch-handle" />
      <span className="arch-kind">{data.node.kind}</span>
      {data.node.label}
      <Handle type="source" position={Position.Right} className="arch-handle" />
      <Handle type="source" position={Position.Bottom} id="b" className="arch-handle" />
    </div>
  );
}

const nodeTypes = { system: SystemNode };

/** React Flow canvas: read-only, animated edges, click a node to select it. */
export default function ArchFlow({ arch, selected, onSelect }: { arch: Architecture; selected: string; onSelect: (id: string) => void }) {
  const nodes = useMemo<Node<Data>[]>(
    () => arch.nodes.map((n) => ({ id: n.id, type: "system", position: { x: n.x, y: n.y }, data: { node: n, selected: n.id === selected } })),
    [arch, selected],
  );
  const edges = useMemo<Edge[]>(
    () =>
      arch.edges.map((e, i) => {
        const a = arch.nodes.find((n) => n.id === e.from)!;
        const b = arch.nodes.find((n) => n.id === e.to)!;
        const vertical = Math.abs(b.y - a.y) > Math.abs(b.x - a.x);
        return {
          id: `${arch.id}-${i}`,
          source: e.from,
          target: e.to,
          sourceHandle: vertical && b.y > a.y ? "b" : undefined,
          targetHandle: vertical && b.y > a.y ? "t" : undefined,
          label: e.label,
          animated: true,
          className: "arch-edge",
          markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16 },
        };
      }),
    [arch],
  );

  return (
    <ReactFlow
      key={arch.id}
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodeClick={(_, n) => onSelect(n.id)}
      fitView
      fitViewOptions={{ padding: 0.18 }}
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable
      zoomOnScroll={false}
      panOnScroll={false}
      preventScrolling={false}
      proOptions={{ hideAttribution: true }}
    >
      <Background gap={28} size={1} />
    </ReactFlow>
  );
}
