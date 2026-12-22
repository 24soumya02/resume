const datastreams = [
  { x: 190, y: 138, color: "#22d3ee", size: 3.5, delay: "0s" },
  { x: 380, y: 120, color: "#a78bfa", size: 2.5, delay: "0.8s" },
  { x: 620, y: 200, color: "#34d399", size: 2.5, delay: "1.6s" },
  { x: 860, y: 160, color: "#22d3ee", size: 4, delay: "0.4s" },
  { x: 1140, y: 95, color: "#a78bfa", size: 2.5, delay: "2.1s" },
  { x: 260, y: 520, color: "#34d399", size: 2.5, delay: "1.2s" },
  { x: 480, y: 440, color: "#22d3ee", size: 3.5, delay: "0.2s" },
  { x: 760, y: 360, color: "#a78bfa", size: 3, delay: "1.8s" },
  { x: 1010, y: 390, color: "#34d399", size: 3.5, delay: "0.9s" },
  { x: 1280, y: 480, color: "#22d3ee", size: 2.5, delay: "2.6s" },
  { x: 180, y: 760, color: "#a78bfa", size: 2.5, delay: "1.5s" },
  { x: 500, y: 760, color: "#22d3ee", size: 3, delay: "0.6s" },
  { x: 780, y: 700, color: "#34d399", size: 2.5, delay: "2.2s" },
  { x: 1030, y: 740, color: "#a78bfa", size: 4, delay: "0.3s" },
  { x: 1300, y: 790, color: "#22d3ee", size: 2.5, delay: "1.1s" },
];

const streamPaths = [
  "M -60 180 C 120 180 210 90 380 120 S 680 230 860 160 S 1180 60 1500 140",
  "M -60 450 C 160 360 290 500 480 440 S 820 310 1010 390 S 1290 510 1500 440",
  "M -60 780 C 160 720 320 830 500 760 S 850 670 1030 740 S 1310 840 1500 770",
  "M 230 -30 C 270 160 170 320 260 520 S 350 760 290 960",
  "M 1160 -30 C 1090 150 1220 320 1140 540 S 1070 780 1170 960",
];

const snippets = [
  {
    text: "SELECT event_type,\n       COUNT(*)\nFROM app_logs\nGROUP BY 1;",
    className: "left-[2%] top-[19%]",
  },
  {
    text: 'pipeline = Pipeline([\n  "ingest",\n  "transform",\n  "load",\n])',
    className: "right-[2%] top-[15%] text-right",
  },
  {
    text: "embed(chunks)\n  .upsert(index)",
    className: "left-[3%] top-[57%]",
  },
  {
    text: '{\n  "event": "api_log",\n  "status": 200\n}',
    className: "right-[2.5%] top-[60%] text-right",
  },
  {
    text: "airbyte.sync()\n  -> bigquery",
    className: "left-[2%] bottom-[9%]",
  },
  {
    text: "vector_search(query,\n  top_k=8)",
    className: "right-[2%] bottom-[11%] text-right",
  },
];

export function DataBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070d]"
    >
      <div className="bg-grid absolute inset-0 opacity-90" />
      <div className="bg-dots absolute inset-0 opacity-70" />

      <div className="animate-pulse-glow absolute left-1/2 top-[-280px] h-[640px] w-[860px] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[130px]" />
      <div className="absolute right-[-180px] top-[22%] h-[440px] w-[440px] rounded-full bg-violet-600/12 blur-[130px]" />
      <div className="absolute left-[-180px] top-[58%] h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[130px]" />
      <div className="absolute bottom-[-220px] right-[18%] h-[460px] w-[460px] rounded-full bg-sky-600/10 blur-[140px]" />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-40"
      >
        <defs>
          <linearGradient id="data-flow-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="28%" stopColor="#22d3ee" stopOpacity="0.65" />
            <stop offset="62%" stopColor="#8b5cf6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="data-flow-gradient-v" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>

        {streamPaths.map((path, index) => (
          <path
            key={path}
            d={path}
            fill="none"
            stroke={
              index > 2
                ? "url(#data-flow-gradient-v)"
                : "url(#data-flow-gradient)"
            }
            strokeWidth={index > 2 ? 0.8 : 1}
            className={index % 2 === 0 ? "data-flow" : "data-flow-slow"}
          />
        ))}

        {datastreams.map((node) => (
          <g key={`${node.x}-${node.y}`}>
            <circle
              cx={node.x}
              cy={node.y}
              r={node.size * 3.4}
              fill={node.color}
              opacity={0.08}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r={node.size}
              fill={node.color}
              className="data-node"
              style={{ animationDelay: node.delay }}
            />
          </g>
        ))}

        <g className="fill-slate-400/25 font-mono text-[10px] uppercase tracking-[0.24em]">
          <text x={140} y={120}>
            ingest
          </text>
          <text x={340} y={104}>
            transform
          </text>
          <text x={820} y={144}>
            warehouse
          </text>
          <text x={960} y={374}>
            retrieve
          </text>
          <text x={460} y={744}>
            serve
          </text>
        </g>
      </svg>

      {snippets.map((snippet) => (
        <pre
          key={snippet.text}
          className={`absolute hidden whitespace-pre font-mono text-[10px] leading-relaxed text-slate-400/[0.13] lg:block ${snippet.className}`}
        >
          {snippet.text}
        </pre>
      ))}
    </div>
  );
}
