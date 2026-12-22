import { cn } from "@/lib/utils";

export interface LogRow {
  id: string;
  hash: string;
  title: string;
  by: string;
  parents: string[];
}

function lane(id: string) {
  return id === "sent" || id === "draft" ? 38 : 18;
}

export function GraphLines({ rows }: { rows: LogRow[] }): React.JSX.Element {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 56 ${rows.length * 54}`}
      className="pointer-events-none absolute inset-y-0 left-0 w-14"
      strokeWidth="1.6"
    >
      {rows.map(({ id, parents }, index) => {
        const x = lane(id),
          y = index * 54 + 27;
        if (!parents.length)
          return <path key={id} d={`M${x} ${y}v27`} className="stroke-quiet opacity-45" />;
        return parents.map((parent) => {
          const end = rows.findIndex((row) => row.id === parent) * 54 + 27;
          const target = lane(parent);
          return (
            <path
              key={id + parent}
              d={
                x === target
                  ? `M${x} ${y}V${end}`
                  : `M${x} ${y}V${end - 30}C${x} ${end - 13} ${target} ${end - 17} ${target} ${end}`
              }
              fill="none"
              strokeDasharray={id === "draft" ? "3 4" : undefined}
              className={x === 38 || target === 38 ? "stroke-inbox" : "stroke-quiet"}
            />
          );
        });
      })}
      {rows.map(({ id }, i) => (
        <circle
          key={id}
          cx={lane(id)}
          cy={i * 54 + 27}
          r={id === "merge" ? 6 : 5}
          strokeDasharray={id === "draft" ? "2.5 2.5" : undefined}
          className={cn(
            "fill-chalk stroke-raised",
            id === "draft" && "fill-board stroke-inbox",
            id === "sent" && "fill-inbox",
            id === "merge" && "fill-action",
          )}
        />
      ))}
    </svg>
  );
}
