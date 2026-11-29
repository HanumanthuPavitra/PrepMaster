import { useState } from "react";
import { 
  BookOpen, 
  PlayCircle, 
  ExternalLink, 
  Compass, 
  Code2, 
  GraduationCap, 
  Sparkles, 
  Layers, 
  BookMarked,
  ArrowRight,
  Flame,
  Award
} from "lucide-react";

interface SkillsViewProps {
  skillName: string;
}

interface TimelineItem {
  title: string;
  description: string;
  duration: string;
  focus: string;
}

interface CuratedResource {
  title: string;
  type: "Documentation" | "Video" | "Article";
  url: string;
  platform: string;
}

interface SkillData {
  title: string;
  subtitle: string;
  description: string;
  timeline: TimelineItem[];
  resources: CuratedResource[];
  sandboxUrl: string;
  sandboxPlatform: string;
}

export default function SkillsView({ skillName }: SkillsViewProps) {
  // Decode parameters
  const decodedSkill = decodeURIComponent(skillName).trim();

  // Dynamic Skill Blueprint Generator
  const getSkillDetails = (name: string): SkillData => {
    const normalized = name.toUpperCase().replace(/\s+/g, "");

    // 1. DATA STRUCTURES & ALGORITHMS (DSA)
    if (normalized.includes("DSA") || normalized.includes("ALGORITHM") || normalized.includes("PROBLEM")) {
      return {
        title: "Data Structures & Algorithms (DSA)",
        subtitle: "The absolute standard for product engineering interviews",
        description: "Master computational problem-solving, asymptotic runtimes (Big O), and structural manipulation techniques required to pass coding screens.",
        timeline: [
          { title: "Arrays & Two-Pointers", description: "Learn spatial sorting and linear searches, indexing manipulation, and inward sliding windows.", duration: "Week 1", focus: "In-place swaps, prefix sums, binary bounds" },
          { title: "Stacks, Queues, & Lists", description: "Understand sequential memory stacks, doubly-linked traversals, and ring-buffer tracking patterns.", duration: "Week 2", focus: "Parenthesis matching, recursion stacks, deque pointers" },
          { title: "Tree Traversals & BSTs", description: "Master hierarchical binary maps, recursive pre/in/post orders, and depth validations.", duration: "Week 3", focus: "DFS, BFS level order, boundary printing" },
          { title: "Graph Algorithms & Shortest Paths", description: "Explore node grids, adjacency tables, cycles, and dynamic target tracing.", duration: "Week 4", focus: "Kahn's indegrees, Dijkstra's priority queues, topological maps" },
          { title: "Dynamic Programming (DP)", description: "Optimize recursion with memoization, overlapping subproblems, and bottom-up matrices.", duration: "Week 5", focus: "LCS, Knapsack partitions, linear transitions" }
        ],
        resources: [
          { title: "GeeksforGeeks DSA Study Guide", type: "Documentation", url: "https://www.geeksforgeeks.org/data-structures/", platform: "GeeksforGeeks" },
          { title: "Abdul Bari: Mastery of Algorithms Playlist", type: "Video", url: "https://www.youtube.com/@abdul_bari", platform: "YouTube" },
          { title: "NeetCode 150 Core List Blueprint", type: "Article", url: "https://neetcode.io/practice", platform: "NeetCode" }
        ],
        sandboxUrl: "https://leetcode.com/problemset/all/",
        sandboxPlatform: "LeetCode Workspace"
      };
    }

    // 2. SYSTEM DESIGN
    if (normalized.includes("DESIGN") || normalized.includes("ARCHITECTURE")) {
      return {
        title: "System Design & Distributed Architectures",
        subtitle: "Scale systems to handle millions of concurrent requests",
        description: "Analyze microservice segmentation, horizontal databases scaling, messaging buses, and edge caching strategies to frame high-level layouts.",
        timeline: [
          { title: "Web Architecture Basics & CDN Caching", description: "Detail HTTP connection life cycles, load balancers, DNS, and edge static caching.", duration: "Week 1", focus: "Reverse proxies, HLS/DASH streaming, geographical routing" },
          { title: "Database Sharding & Replication", description: "Compare SQL ACID properties vs NoSQL eventual consistency and master-slave setups.", duration: "Week 2", focus: "Consistent hashing, indexing, CAP theorem" },
          { title: "Caching Layers & Redis Architectures", description: "Implement caching structures (write-back, read-through) to minimize database locks.", duration: "Week 3", focus: "LRU evictions, cache stampede mitigation" },
          { title: "Asynchronous Message Queues", description: "Integrate decoupled event buses to handle flash sale traffic or processing streams.", duration: "Week 4", focus: "Kafka partitions, RabbitMQ task distribution" },
          { title: "Idempotency & Secure Transaction ledgers", description: "Audit payments and financial states to prevent duplicate transactions under load.", duration: "Week 5", focus: "Idempotency keys, Saga patterns, distributed lock managers" }
        ],
        resources: [
          { title: "System Design Primer - Github Repository", type: "Documentation", url: "https://github.com/donnemartin/system-design-primer", platform: "GitHub" },
          { title: "ByteByteGo: System Design Fundaments", type: "Video", url: "https://www.youtube.com/@ByteByteGo", platform: "YouTube" },
          { title: "Designing Data-Intensive Applications Cheat Sheet", type: "Article", url: "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/", platform: "O'Reilly Guide" }
        ],
        sandboxUrl: "https://github.com/donnemartin/system-design-primer",
        sandboxPlatform: "System Design Roadmap"
      };
    }

    // 3. DATABASES & SQL (DBMS)
    if (normalized.includes("SQL") || normalized.includes("DB") || normalized.includes("SCHEMA")) {
      return {
        title: "SQL & Relational Database Management",
        subtitle: "Query, normalize, and optimize transactional databases",
        description: "Enforce ACID properties. Write optimized recursive CTEs, nested window calculations, and structured composite keys.",
        timeline: [
          { title: "Relational Theory & Basic Joins", description: "Design table schemas with foreign key bounds and master multi-table INNER/LEFT joins.", duration: "Week 1", focus: "Foreign keys, outer exclusions, alias naming" },
          { title: "Aggregations & Grouping Metrics", description: "Compute regional financial summaries and calculate custom calendar intervals.", duration: "Week 2", focus: "GROUP BY, HAVING checks, SUM/COUNT aggregates" },
          { title: "Subqueries & Common Table Expressions (CTEs)", description: "Write reusable recursive blocks to traverse organizational reporting loops.", duration: "Week 3", focus: "Recursive WITH structures, nested subqueries" },
          { title: "Analytical Window Functions", description: "Calculate running transaction averages and isolate sequential event timelines.", duration: "Week 4", focus: "LEAD/LAG offsets, ROW_NUMBER() partitioning" },
          { title: "Database Indexing & Query Optimizations", description: "Leverage B-Tree page layouts to eliminate slow full-table scans.", duration: "Week 5", focus: "EXPLAIN plans, composite keys, lock prevention" }
        ],
        resources: [
          { title: "W3Schools SQL Tutorial Core References", type: "Documentation", url: "https://www.w3schools.com/sql/", platform: "W3Schools" },
          { title: "SelectStarSQL: Interactive Query Challenges", type: "Article", url: "https://selectstarsql.com/", platform: "SelectStar" },
          { title: "Karan Pratap Singh: Databases Engineering Playlist", type: "Video", url: "https://www.youtube.com/@karanpratapsingh", platform: "YouTube" }
        ],
        sandboxUrl: "https://www.hackerrank.com/domains/sql",
        sandboxPlatform: "HackerRank SQL Practice"
      };
    }

    // 4. COMPUTER NETWORKS (NETWORKING)
    if (normalized.includes("NET") || normalized.includes("OSI") || normalized.includes("ROUTE")) {
      return {
        title: "Computer Networks & OSI Modeling",
        subtitle: "Trace packet lifecycles across subnet boundaries",
        description: "Master routing tables, DNS resolutions, handshake sequences, TLS/HTTPS encryptions, and socket parameters.",
        timeline: [
          { title: "OSI Stack Model & Packets", description: "Trace data encapsulation down from application text to physical pulses.", duration: "Week 1", focus: "IP headers, MAC address mapping, frame splits" },
          { title: "ARP Broadcasts & Router Gateways", description: "Resolve local router MACs and trace packet paths through subnet gates.", duration: "Week 2", focus: "ARP tables, default gateways, subnets" },
          { title: "TCP Handshakes & Connection Lifecycles", description: "Master SYN/ACK sequences, window sliding flows, and packet retry logic.", duration: "Week 3", focus: "Three-way handshake, socket timeouts" },
          { title: "DNS Resolutions & Host Checks", description: "Trace checks from host files to authoritative name server responses.", duration: "Week 4", focus: "DNS caching layers, NS lookups, CNAME registers" },
          { title: "TLS Handshake & Secure Web Services", description: "Enforce HTTPS payloads using public/private key exchanges.", duration: "Week 5", focus: "Symmetric encryptions, CA certs, signature validation" }
        ],
        resources: [
          { title: "Cloudflare: What is Networking Reference Guide", type: "Documentation", url: "https://www.cloudflare.com/learning/network-layer/what-is-the-network-layer/", platform: "Cloudflare Learning" },
          { title: "Computer Networks Course - Kurose & Ross", type: "Article", url: "https://gaia.cs.umass.edu/kurose_ross/", platform: "UMass Gaia" },
          { title: "Neso Academy: Computer Networks Course", type: "Video", url: "https://www.youtube.com/@nesoacademy", platform: "YouTube" }
        ],
        sandboxUrl: "https://www.hackerrank.com/domains/shell",
        sandboxPlatform: "Network Shell Sandbox"
      };
    }

    // 5. DEFAULT FALLBACK BLUEPRINT (E.g. Java, Python, C++, Operating Systems, Web Dev)
    return {
      title: `${decodedSkill} Mastery Plan`,
      subtitle: `Dynamic technical preparation roadmap for ${decodedSkill}`,
      description: `Understand the core principles, practical paradigms, and screening expectations to successfully present your expertise in ${decodedSkill}.`,
      timeline: [
        { title: `${decodedSkill} Foundational Architecture`, description: "Study compile-time mechanics, variables allocations, and basic syntax types.", duration: "Week 1", focus: "Standard types, runtime memory bounds" },
        { title: "Object Relations & Advanced Concepts", description: "Master inheritance designs, interfaces agreements, and exceptions blocks.", duration: "Week 2", focus: "Polymorphism, custom error structures" },
        { title: "Asynchronous Operations & Routines", description: "Execute parallel operations safely using standard thread groups or locks.", duration: "Week 3", focus: "Event loops, synchronization barriers" },
        { title: "Data Integration & Optimizations", description: "Connect systems to transactional layers and eliminate nested loop overheads.", duration: "Week 4", focus: "Query plans, payload sorting" },
        { title: "Production System Deployment", description: "Package software modules and deploy utilizing standard container frameworks.", duration: "Week 5", focus: "CI pipelines, health parameters, scaling configs" }
      ],
      resources: [
        { title: `${decodedSkill} MDN Developer Documents`, type: "Documentation", url: "https://developer.mozilla.org/en-US/", platform: "MDN Web Docs" },
        { title: "FreeCodeCamp Technical Library Guides", type: "Article", url: "https://www.freecodecamp.org/news/", platform: "FreeCodeCamp" },
        { title: "TechWorld with Nana: Modern Engineering", type: "Video", url: "https://www.youtube.com/@TechWorldwithNana", platform: "YouTube" }
      ],
      sandboxUrl: "https://www.hackerrank.com/domains",
      sandboxPlatform: "HackerRank Practice Workspace"
    };
  };

  const skill = getSkillDetails(decodedSkill);
  const [timelineStatus, setTimelineStatus] = useState<boolean[]>(new Array(skill.timeline.length).fill(false));

  const toggleStepCompleted = (index: number) => {
    const updated = [...timelineStatus];
    updated[index] = !updated[index];
    setTimelineStatus(updated);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 relative z-10">
      {/* Upper Navigation Links */}
      <div className="mb-6">
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
        >
          <span>← Back to Previous View</span>
        </button>
      </div>

      {/* Main Banner */}
      <div className="relative mb-10 overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-tr from-white via-slate-50/50 to-indigo-50/30 p-6 sm:p-8 shadow-2xl shadow-slate-100">
        <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-indigo-50/30 blur-2xl" />
        <div className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600">
          <Award className="h-5 w-5" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="inline-flex items-center space-x-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600 border border-indigo-100">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Placement Skill Blueprint</span>
          </span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight sm:text-3xl">{skill.title}</h1>
          <p className="text-sm font-semibold text-slate-500">{skill.subtitle}</p>
          <p className="text-xs text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
            {skill.description}
          </p>
        </div>
      </div>

      {/* THREE LAYERS: ROADMAP | RESOURCES | CODE PLAYGROUND */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        
        {/* Layer 1: Vertical Timeline Roadmap */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xl shadow-slate-100">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight flex items-center space-x-2">
              <Compass className="h-5 w-5 text-indigo-600" />
              <span>Learning Timeline Roadmap</span>
            </h3>
            <p className="text-xs text-slate-500 font-normal mt-0.5">
              Follow this step-by-step technical progression. Check off completed scopes to track progress.
            </p>
          </div>

          {/* Timeline Node Chain */}
          <div className="relative border-l border-slate-200 pl-6 ml-3 space-y-8 my-4">
            {skill.timeline.map((item, idx) => {
              const isCompleted = timelineStatus[idx];
              return (
                <div key={idx} className="relative">
                  {/* Circle Indicator */}
                  <div 
                    onClick={() => toggleStepCompleted(idx)}
                    className={`absolute -left-[35px] top-1.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border-2 transition-all ${
                      isCompleted 
                        ? "bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/20" 
                        : "bg-slate-50 border-slate-200 text-slate-500 hover:border-indigo-600 hover:text-indigo-600"
                    }`}
                  >
                    {isCompleted ? (
                      <span className="text-[10px] font-black">✓</span>
                    ) : (
                      <span className="text-[9px] font-bold">{idx + 1}</span>
                    )}
                  </div>

                  {/* Content Container */}
                  <div className={`p-4 rounded-2xl border transition-all ${
                    isCompleted 
                      ? "border-emerald-200 bg-emerald-50/20" 
                      : "border-slate-100 bg-slate-50/30 hover:bg-slate-50/80"
                  }`}>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h4 className={`text-sm font-bold tracking-tight ${isCompleted ? "text-emerald-700 line-through opacity-70" : "text-slate-800"}`}>
                        {item.title}
                      </h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-white px-2 py-0.5 rounded-md border border-slate-200 text-slate-500">
                        {item.duration}
                      </span>
                    </div>
                    <p className={`text-xs leading-relaxed ${isCompleted ? "text-emerald-600/80" : "text-slate-600 font-normal"}`}>
                      {item.description}
                    </p>
                    <div className="mt-2.5 flex items-center space-x-1.5 text-[10px] font-bold">
                      <span className="uppercase text-indigo-600 tracking-wider">Key Focus:</span>
                      <span className="font-mono text-slate-500">{item.focus}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side Stack: Resources & Sandbox Pathways */}
        <div className="space-y-6">
          
          {/* Practice Gateway */}
          <div className="rounded-3xl border border-indigo-100 bg-indigo-50/30 p-6 shadow-2xl shadow-slate-100/50 flex flex-col justify-between min-h-[180px]">
            <div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 mb-4">
                <Code2 className="h-5 w-5" />
              </span>
              <h4 className="text-base font-bold text-slate-900 tracking-tight">Practice Sandbox Gateway</h4>
              <p className="text-xs text-slate-500 leading-relaxed mt-1.5 font-normal">
                Put your skills to the test. Compile, debug, and run solutions inside industry-standard practice paths.
              </p>
            </div>
            
            <a
              href={skill.sandboxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-10 items-center justify-center space-x-2 rounded-2xl bg-indigo-600 text-xs font-bold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/10 transition-all cursor-pointer"
            >
              <span>Launch {skill.sandboxPlatform}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Curated Material Blocks */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xl shadow-slate-100">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight flex items-center space-x-2 mb-4 border-b border-slate-100 pb-3">
              <BookMarked className="h-4.5 w-4.5 text-slate-400" />
              <span>Curated Material Blocks</span>
            </h4>

            <div className="space-y-3">
              {skill.resources.map((res, i) => (
                <a
                  key={i}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-indigo-500/30 hover:bg-indigo-50/30 transition-all"
                >
                  <div className="space-y-1">
                    <span className={`inline-block text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                      res.type === "Documentation" ? "bg-sky-50 text-sky-600 border-sky-100" :
                      res.type === "Video" ? "bg-rose-50 text-rose-600 border-rose-100" :
                      "bg-emerald-50 text-emerald-600 border-emerald-100"
                    }`}>
                      {res.type}
                    </span>
                    <p className="text-xs font-bold text-slate-700 leading-relaxed group-hover:text-indigo-600 transition-colors">
                      {res.title}
                    </p>
                  </div>
                  <div className="text-slate-400 group-hover:text-indigo-600 transition-colors">
                    <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
