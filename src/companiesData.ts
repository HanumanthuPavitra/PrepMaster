import { Company } from "./types";

export const MASTER_COMPANIES: Company[] = [
  // TIER 1: PRODUCT-BASED COMPANIES (20)
  {
    id: "google",
    name: "Google",
    tier: "Product",
    cardA: {
      requiredSkills: ["DSA", "System Design", "C++", "Java", "Python", "OS", "DBMS", "Problem Solving"]
    },
    cardB: {
      testRounds: ["Online Assessment", "Phone Screen", "3x Technical Coding", "Googlyness"],
      interviewQuestions: [
        {
          question: "Detect and remove a cycle in a directed graph.",
          domain: "Coding",
          hint: "Use DFS cycle detection with recursion stack state or Kahn's algorithm (indegree counting) to find cycles, then break the boundary edge."
        },
        {
          question: "Design a global video streaming platform like YouTube.",
          domain: "System Design",
          hint: "Address CDN edge caching, video transcoding pipelines, layered client manifests (HLS/DASH), metadata storage in wide-column databases, and read-heavy caching strategies."
        }
      ]
    }
  },
  {
    id: "microsoft",
    name: "Microsoft",
    tier: "Product",
    cardA: {
      requiredSkills: ["DSA", "OOPs", "C#", ".NET", "Azure basics", "SQL", "System Design"]
    },
    cardB: {
      testRounds: ["OA", "2x Technical", "Design", "HR"],
      interviewQuestions: [
        {
          question: "Reverse a linked list in groups of K.",
          domain: "Coding",
          hint: "Keep track of subsegment head, reverse k elements iteratively, then wire the tail pointers together recursively."
        },
        {
          question: "Design a distributed rate limiter.",
          domain: "System Design",
          hint: "Implement sliding window logs or token bucket with Redis memory backing to synchronize limit state across server instances."
        }
      ]
    }
  },
  {
    id: "amazon",
    name: "Amazon",
    tier: "Product",
    cardA: {
      requiredSkills: ["DSA", "Java/Python", "OOPs", "AWS basics", "System Design", "Leadership Principles"]
    },
    cardB: {
      testRounds: ["OA", "2x Coding", "Bar Raiser Round"],
      interviewQuestions: [
        {
          question: "Find the median of a running stream of data.",
          domain: "Coding",
          hint: "Maintain a max-heap for the smaller half and a min-heap for the larger half of inputs. Balance sizes so they differ by at most 1."
        },
        {
          question: "Tell me about a time you committed to a deadline and failed.",
          domain: "Behavioral",
          hint: "Format via STAR methodology. Emphasize Customer Obsession and Ownership. Explain what you learned and how you remediated next milestones."
        }
      ]
    }
  },
  {
    id: "meta",
    name: "Meta",
    tier: "Product",
    cardA: {
      requiredSkills: ["DSA", "React", "JavaScript", "System Design", "Product Thinking"]
    },
    cardB: {
      testRounds: ["Coding Speed Test", "Architecture", "Behavioral"],
      interviewQuestions: [
        {
          question: "Find the Kth largest element in an array.",
          domain: "Coding",
          hint: "Use Quickselect for O(N) average time complexity, or a min-heap of size K for O(N log K)."
        },
        {
          question: "Design the news feed architecture for millions of concurrent users.",
          domain: "System Design",
          hint: "Use hybrid push/pull architectures. Fans out posts to active follower timelines; pulls from celebrity tables dynamically."
        }
      ]
    }
  },
  {
    id: "apple",
    name: "Apple",
    tier: "Product",
    cardA: {
      requiredSkills: ["Swift/Objective-C", "iOS Dev", "OS fundamentals", "Networking", "Debugging"]
    },
    cardB: {
      testRounds: ["OA", "Low-level Systems", "Architecture"],
      interviewQuestions: [
        {
          question: "Explain retain cycles and memory management in Swift.",
          domain: "CS Core",
          hint: "Detail Automatic Reference Counting (ARC). Weak or unowned keywords break strong reference cycles between closure bindings."
        },
        {
          question: "Implement a custom memory allocator.",
          domain: "Coding",
          hint: "Manage a static pre-allocated heap block. Maintain standard lists of free memory partitions and merge contiguous vacant spaces."
        }
      ]
    }
  },
  {
    id: "netflix",
    name: "Netflix",
    tier: "Product",
    cardA: {
      requiredSkills: ["DSA", "Distributed Systems", "Microservices", "Java/Python", "Cloud"]
    },
    cardB: {
      testRounds: ["Tech Screen", "Distributed Architecture", "Context over Control Alignment"],
      interviewQuestions: [
        {
          question: "Design an elastic cloud service scaling algorithm.",
          domain: "System Design",
          hint: "Leverage real-time CPU/Request load triggers paired with smoothed predictive moving averages to prevent rapid spin up/down thrashing."
        },
        {
          question: "Implement a distributed stream rate limiter.",
          domain: "Coding",
          hint: "Track client tokens in dynamic cluster nodes using Consistent Hashing. Sync state asynchronously to preserve minimal user connection delays."
        }
      ]
    }
  },
  {
    id: "oracle",
    name: "Oracle",
    tier: "Product",
    cardA: {
      requiredSkills: ["SQL", "DBMS", "Java", "PL/SQL", "Backend Systems"]
    },
    cardB: {
      testRounds: ["Aptitude", "Coding MCQ", "SQL Live Panel"],
      interviewQuestions: [
        {
          question: "Write an optimized recursive CTE to fetch an organizational hierarchy.",
          domain: "CS Core",
          hint: "Implement WITH RECURSIVE linking employee manager IDs iteratively to parent rows, restricting deep depths to bypass execution locks."
        },
        {
          question: "Explain B+ Tree indexing internal page splits.",
          domain: "CS Core",
          hint: "Explain how parent keys split mid-node upon insertion overflows, pushing copy up structures dynamically to balance lookup depths."
        }
      ]
    }
  },
  {
    id: "adobe",
    name: "Adobe",
    tier: "Product",
    cardA: {
      requiredSkills: ["JavaScript", "UI/UX", "DSA", "Frontend frameworks", "System Design basics"]
    },
    cardB: {
      testRounds: ["OA", "Frontend Engineering", "Systems"],
      interviewQuestions: [
        {
          question: "Implement a deep clone utility function in vanilla JS handling circular references.",
          domain: "Coding",
          hint: "Maintain a WeakMap tracking visited object references. Clone values recursively while querying the map to prevent infinite loops."
        },
        {
          question: "Design a real-time collaborative document editing layer.",
          domain: "System Design",
          hint: "Discuss Operational Transformation (OT) or Conflict-free Replicated Data Types (CRDTs) over low-latency WebSockets."
        }
      ]
    }
  },
  {
    id: "cisco",
    name: "Cisco",
    tier: "Product",
    cardA: {
      requiredSkills: ["Networking", "CCNA concepts", "OSI model", "Python", "Security basics"]
    },
    cardB: {
      testRounds: ["Aptitude", "Basic Coding", "Core Networking"],
      interviewQuestions: [
        {
          question: "Trace the exact lifetime of a packet across subnet boundaries using TCP/IP layers.",
          domain: "CS Core",
          hint: "Detail ARP broadcasts for local router MAC bindings, packet headers encap/decap, IP routing tables, and TCP port session demux."
        },
        {
          question: "Write a script to parse routing tables.",
          domain: "Coding",
          hint: "Input unstructured route command lines. Read text matches using standard regex captures to extract gateways, metrics, and active interfaces."
        }
      ]
    }
  },
  {
    id: "nvidia",
    name: "NVIDIA",
    tier: "Product",
    cardA: {
      requiredSkills: ["C++", "CUDA", "DSA", "GPU architecture, Linux"]
    },
    cardB: {
      testRounds: ["C++ Pointers Core", "Hardware Architecture", "Parallel Programming"],
      interviewQuestions: [
        {
          question: "Write a thread-safe lock-free queue in C++.",
          domain: "Coding",
          hint: "Utilize std::atomic for tail/head pointer indices. Implement compare-and-swap (CAS) loops to safely increment positions."
        },
        {
          question: "Explain matrix multiplication parallelization inside a CUDA kernel.",
          domain: "CS Core",
          hint: "Break matrices into 2D blocks. Load subsegments into shared thread block memory dynamically to optimize GPU DRAM access strides."
        }
      ]
    }
  },
  {
    id: "intel",
    name: "Intel",
    tier: "Product",
    cardA: {
      requiredSkills: ["C/C++", "Embedded Systems", "Microprocessors", "OS", "Hardware basics"]
    },
    cardB: {
      testRounds: ["Written Test", "Low-level Systems", "Interrupts"],
      interviewQuestions: [
        {
          question: "Explain how DMA bypasses the CPU during high-speed I/O operations.",
          domain: "CS Core",
          hint: "Direct Memory Access handles bus cycles directly to transfer hardware buffers directly to RAM, triggering interrupts only on total completion."
        },
        {
          question: "Write a custom interrupt service routine.",
          domain: "Coding",
          hint: "Maintain small, lock-free logic. Acknowledge the hardware register, push details to a loop queue, and return immediately."
        }
      ]
    }
  },
  {
    id: "qualcomm",
    name: "Qualcomm",
    tier: "Product",
    cardA: {
      requiredSkills: ["C/C++", "Embedded C", "Wireless systems", "DSP", "OS"]
    },
    cardB: {
      testRounds: ["Written Tech", "Core Embedded", "HR"],
      interviewQuestions: [
        {
          question: "Implement a ring buffer data structure optimized for embedded targets.",
          domain: "Coding",
          hint: "Manage read/write pointers within a fixed buffer size. Utilize bitwise masks if sizes are powers of 2 for fast head wrapping."
        },
        {
          question: "Explain mutual exclusion primitives in RTOS.",
          domain: "CS Core",
          hint: "Compare binary semaphores vs Mutexes. Highlight priority inheritance behaviors used to prevent priority inversion locks."
        }
      ]
    }
  },
  {
    id: "paypal",
    name: "PayPal",
    tier: "Product",
    cardA: {
      requiredSkills: ["Java", "Microservices", "APIs", "Security", "DSA"]
    },
    cardB: {
      testRounds: ["Hackerrank", "2x Backend", "Managerial"],
      interviewQuestions: [
        {
          question: "Design an idempotent API payment processing system.",
          domain: "System Design",
          hint: "Store unique client idempotency keys inside database tables. Lock records during processing to reject dual debit entries."
        },
        {
          question: "Handle distributed transaction patterns across microservices.",
          domain: "System Design",
          hint: "Utilize the Saga Pattern. Combine sequential microservice requests with cascading compensation endpoints to revert step failures."
        }
      ]
    }
  },
  {
    id: "salesforce",
    name: "Salesforce",
    tier: "Product",
    cardA: {
      requiredSkills: ["Apex", "Java", "Cloud", "CRM systems", "APIs"]
    },
    cardB: {
      testRounds: ["Multi-choice Tech", "Architecture", "Fit"],
      interviewQuestions: [
        {
          question: "Explain multi-tenant architecture and governor limits in cloud environments.",
          domain: "CS Core",
          hint: "Explain resource virtualization sharing. Governor limits enforce strict execution boundaries (e.g. max SQL queries) to prevent tenant monopolization."
        },
        {
          question: "Design an asynchronous background job processing queue.",
          domain: "System Design",
          hint: "Utilize database-backed job tables. Use dedicated workers pulling messages, managing lease locks, and writing diagnostic feedback."
        }
      ]
    }
  },
  {
    id: "uber",
    name: "Uber",
    tier: "Product",
    cardA: {
      requiredSkills: ["DSA", "System Design", "Distributed Systems", "Python/Go", "SQL"]
    },
    cardB: {
      testRounds: ["Machine Coding", "System Design", "Cultural Fit"],
      interviewQuestions: [
        {
          question: "Design a real-time geospatial dispatch system like Uber Ride.",
          domain: "System Design",
          hint: "Utilize geospatial indexing algorithms like H3 or S2. Group active driver coordinates inside memory tables to compute rapid distance maps."
        },
        {
          question: "Find the shortest path across dynamically weighted spatial coordinates.",
          domain: "Coding",
          hint: "Implement Dijkstra's or A* search using a min-priority queue, updating distance values based on real-time traffic speeds."
        }
      ]
    }
  },
  {
    id: "atlassian",
    name: "Atlassian",
    tier: "Product",
    cardA: {
      requiredSkills: ["Java", "React", "System Design", "APIs", "Cloud basics"]
    },
    cardB: {
      testRounds: ["Interactive Code Design", "Concurrency", "Values Match"],
      interviewQuestions: [
        {
          question: "Design a high-concurrency event publishing queue.",
          domain: "Coding",
          hint: "Maintain thread-safe producer-consumer buffers. Utilize conditional locks to block worker threads during empty cycles."
        },
        {
          question: "Implement a rate limiter for API gateway entrypoints.",
          domain: "System Design",
          hint: "Discuss sliding window logs via memory databases like Redis to check user limits in microsecond intervals."
        }
      ]
    }
  },
  {
    id: "sap",
    name: "SAP",
    tier: "Product",
    cardA: {
      requiredSkills: ["ABAP", "ERP systems", "SQL", "Java", "Business logic"]
    },
    cardB: {
      testRounds: ["Coding Test", "Technical Interview", "HR"],
      interviewQuestions: [
        {
          question: "Explain how SAP ERP tables handle transactional consistency.",
          domain: "CS Core",
          hint: "Detail standard ACID compliance properties. Use strict enqueue/dequeue lock mechanisms inside SAP central lock managers."
        },
        {
          question: "Write an optimized SQL query to pull inventory logs.",
          domain: "Coding",
          hint: "Leverage composite index keys and partition query ranges. Avoid nested inner selects to optimize database query executions."
        }
      ]
    }
  },
  {
    id: "vmware",
    name: "VMware",
    tier: "Product",
    cardA: {
      requiredSkills: ["Virtualization", "Cloud", "Linux", "Networking", "C/C++"]
    },
    cardB: {
      testRounds: ["Linux Internals", "Hypervisor Architecture", "Coding"],
      interviewQuestions: [
        {
          question: "Explain virtual memory paging and translation lookaside buffer (TLB) misses.",
          domain: "CS Core",
          hint: "Highlight MMU lookup pipelines. TLB misses trigger slow page table traversals in physical memory to fetch missing page frame numbers."
        },
        {
          question: "Implement an LRU cache eviction policy.",
          domain: "Coding",
          hint: "Combine a double-linked list to track item recency with an in-memory hash map to maintain instant O(1) key retrievals."
        }
      ]
    }
  },
  {
    id: "servicenow",
    name: "ServiceNow",
    tier: "Product",
    cardA: {
      requiredSkills: ["JavaScript", "Cloud platforms", "APIs", "ITSM concepts"]
    },
    cardB: {
      testRounds: ["JS Assessment", "Platform Coding", "System Integration"],
      interviewQuestions: [
        {
          question: "Design a workflow engine that executes dependent promises sequentially.",
          domain: "Coding",
          hint: "Use Array.prototype.reduce or async loops to wait for task completions, chaining then handlers dynamically."
        },
        {
          question: "Explain OAuth2 token lifecycle validation.",
          domain: "CS Core",
          hint: "Discuss client credentials workflows. Distinguish short-lived access tokens from securely stored, long-lived refresh tokens."
        }
      ]
    }
  },
  {
    id: "zoho",
    name: "Zoho",
    tier: "Product",
    cardA: {
      requiredSkills: ["Java", "SQL", "Web dev", "Problem solving", "Backend basics"]
    },
    cardB: {
      testRounds: ["Written Aptitude", "2-Day Programming Round", "Technical"],
      interviewQuestions: [
        {
          question: "Write a program to evaluate a complex mathematical expression string matching brackets.",
          domain: "Coding",
          hint: "Maintain call stacks to push operands and operator bounds. Resolve inner scopes first when popping parenthesis boundaries."
        },
        {
          question: "Design an in-memory database parsing tool.",
          domain: "System Design",
          hint: "Utilize structured map-of-maps layout. Support simple SELECT and INSERT operations using basic string filters."
        }
      ]
    }
  },

  // TIER 2: SERVICE-BASED COMPANIES (20)
  {
    id: "tcs",
    name: "TCS",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java/Python", "Aptitude", "Communication", "SQL basics"]
    },
    cardB: {
      testRounds: ["NQT Exam", "Technical", "HR Panel"],
      interviewQuestions: [
        {
          question: "Write a program to reverse an array in-place without helpers.",
          domain: "Coding",
          hint: "Use a two-pointer approach, swapping items at the start and end pointers while moving they closer to the middle index."
        },
        {
          question: "Explain the difference between primary keys and unique constraints.",
          domain: "CS Core",
          hint: "A table can feature only one primary key which strictly prohibits null values; unique keys allow individual null entries."
        }
      ]
    }
  },
  {
    id: "infosys",
    name: "Infosys",
    tier: "Service",
    cardA: {
      requiredSkills: ["DSA basics", "Java", "Pseudocode", "Aptitude", "Communication"]
    },
    cardB: {
      testRounds: ["Infytq/HackWithInfy", "Technical", "HR"],
      interviewQuestions: [
        {
          question: "Write a program checking if a string is a palindrome.",
          domain: "Coding",
          hint: "Compare characters using two pointers moving inward. Strip non-alphanumeric spacing and match casing safely first."
        },
        {
          question: "Explain compile-time vs runtime polymorphism with an example.",
          domain: "CS Core",
          hint: "Compile-time polymorphism uses method overloading (same name, different params). Runtime polymorphism uses method overriding in child classes."
        }
      ]
    }
  },
  {
    id: "wipro",
    name: "Wipro",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "SQL", "Aptitude", "Testing basics", "English communication"]
    },
    cardB: {
      testRounds: ["Elite National Talent Hunt", "Tech", "HR"],
      interviewQuestions: [
        {
          question: "Find the duplicate characters in an input string.",
          domain: "Coding",
          hint: "Store character counts inside a hash map. Filter entry pairs that possess counts larger than 1."
        },
        {
          question: "What is regression testing and why is it automated?",
          domain: "CS Core",
          hint: "Regression tests confirm recent logic patches do not break existing software features. Automation ensures rapid, repeatable codebase sanity."
        }
      ]
    }
  },
  {
    id: "hcltech",
    name: "HCLTech",
    tier: "Service",
    cardA: {
      requiredSkills: ["Networking", "Linux", "Java basics", "Troubleshooting"]
    },
    cardB: {
      testRounds: ["Aptitude", "Practical Troubleshooting", "Technical"],
      interviewQuestions: [
        {
          question: "How do you diagnose a broken network connection using Linux terminal utilities?",
          domain: "CS Core",
          hint: "Utilize ping to check target nodes, traceroute to map intermediate gateways, nslookup to resolve domain names, and netstat for port details."
        },
        {
          question: "Explain static methods in Java.",
          domain: "CS Core",
          hint: "Static methods belong to the class blueprint rather than any individual class instance, so they can be invoked without creating objects."
        }
      ]
    }
  },
  {
    id: "tech-mahindra",
    name: "Tech Mahindra",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "SQL", "Communication", "Basic coding"]
    },
    cardB: {
      testRounds: ["Cognitive Exam", "Technical Panel", "HR"],
      interviewQuestions: [
        {
          question: "Write an SQL query to find the maximum salary from a worker table.",
          domain: "Coding",
          hint: "Use SELECT MAX(salary) FROM worker; or select nested offsets to isolate secondary salaries."
        },
        {
          question: "Explain abstract classes vs interfaces.",
          domain: "CS Core",
          hint: "Abstract classes let you define common properties and concrete methods; interfaces specify contract specifications with complete default abstract signatures."
        }
      ]
    }
  },
  {
    id: "accenture",
    name: "Accenture",
    tier: "Service",
    cardA: {
      requiredSkills: ["DSA", "SQL", "Cloud basics", "Aptitude", "Communication"]
    },
    cardB: {
      testRounds: ["Cognitive/Technical MCQ", "Coding Round", "Live Interview"],
      interviewQuestions: [
        {
          question: "Implement an efficient string sorting routine.",
          domain: "Coding",
          hint: "Convert strings to character arrays, apply quicksort or mergesort algorithms, and rebuild the returned string."
        },
        {
          question: "What are the core differences between IaaS, PaaS, and SaaS?",
          domain: "CS Core",
          hint: "IaaS offers raw virtual infrastructure; PaaS supplies pre-configured deployment runtimes; SaaS delivers end-user software applications directly."
        }
      ]
    }
  },
  {
    id: "cognizant",
    name: "Cognizant",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "Testing", "SQL", "Aptitude", "Communication"]
    },
    cardB: {
      testRounds: ["AMCAT Assessment", "Technical", "HR"],
      interviewQuestions: [
        {
          question: "Explain the collections framework hierarchy in Java.",
          domain: "CS Core",
          hint: "Detail the root Collection interface branching into List (ArrayList, LinkedList), Set (HashSet), and Queue (PriorityQueue), with Map isolated."
        },
        {
          question: "Write an aggregate query grouping entries by calendar months.",
          domain: "Coding",
          hint: "Use GROUP BY with date parsing functions such as MONTH(date_field) and apply aggregate operators like SUM or COUNT."
        }
      ]
    }
  },
  {
    id: "capgemini",
    name: "Capgemini",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "Cloud basics", "Aptitude", "Logical reasoning"]
    },
    cardB: {
      testRounds: ["Pseudo-code round", "Behavioral assessment", "Tech Panel"],
      interviewQuestions: [
        {
          question: "Analyze a 20-line pseudo-code snippet and predict execution paths.",
          domain: "CS Core",
          hint: "Trace looping boundaries and conditional variables line-by-line. Keep active variables and registers structured in lists."
        },
        {
          question: "Explain dependency injection patterns.",
          domain: "CS Core",
          hint: "Explain passing object dependencies from calling managers rather than hardcoding class instantiations inside target code blocks."
        }
      ]
    }
  },
  {
    id: "ibm",
    name: "IBM",
    tier: "Service",
    cardA: {
      requiredSkills: ["AI basics", "Cloud", "Linux", "Python", "Security"]
    },
    cardB: {
      testRounds: ["Cognitive Puzzle", "Coding Test", "Technical Interview"],
      interviewQuestions: [
        {
          question: "Explain supervised vs unsupervised machine learning algorithms.",
          domain: "CS Core",
          hint: "Supervised models learn from pre-labeled training pairs; unsupervised models isolate natural clusters inside unannotated data points."
        },
        {
          question: "How do you manage file system access permissions using chmod commands in Linux?",
          domain: "CS Core",
          hint: "Apply numerical masks: 7 for read/write/execute, 5 for read/execute, etc., split by User, Group, and Other permission categories."
        }
      ]
    }
  },
  {
    id: "deloitte",
    name: "Deloitte",
    tier: "Service",
    cardA: {
      requiredSkills: ["SQL", "Analytics", "Excel", "Case studies", "Communication"]
    },
    cardB: {
      testRounds: ["Aptitude", "Group Case Discussion", "Managerial Interview"],
      interviewQuestions: [
        {
          question: "Analyze an enterprise sales spreadsheet snippet and summarize profit margins.",
          domain: "Aptitude",
          hint: "Compute ratios: (Revenue - Cost) / Revenue. Highlight outliers where low volume pairs with extreme production markups."
        },
        {
          question: "Write SQL joins combining three business metrics tables.",
          domain: "Coding",
          hint: "Chain multiple INNER JOIN statements using shared relational foreign keys, grouping results by regional offices."
        }
      ]
    }
  },
  {
    id: "pwc",
    name: "PwC",
    tier: "Service",
    cardA: {
      requiredSkills: ["Data analytics", "Excel", "Business analysis", "SQL basics"]
    },
    cardB: {
      testRounds: ["Aptitude", "Analytical Assessment", "Interview"],
      interviewQuestions: [
        {
          question: "Explain VLOOKUP vs INDEX MATCH operations in Excel.",
          domain: "Aptitude",
          hint: "VLOOKUP searches left-to-right from a key column. INDEX MATCH can search any column dynamically and consumes less memory."
        },
        {
          question: "How do you identify data anomalies inside corporate transaction data?",
          domain: "Aptitude",
          hint: "Scan for rapid sequential duplicate charges, transactions occurring at abnormal hours, or entries exceeding multiple standard deviations from averages."
        }
      ]
    }
  },
  {
    id: "ey",
    name: "EY",
    tier: "Service",
    cardA: {
      requiredSkills: ["Finance basics", "Data analysis", "Excel", "Communication"]
    },
    cardB: {
      testRounds: ["Online Aptitude", "Domain Interview", "HR"],
      interviewQuestions: [
        {
          question: "What is a balance sheet and how does data analysis support modern risk audits?",
          domain: "Aptitude",
          hint: "A balance sheet summarizes Assets, Liabilities, and Equity. Data tools identify transaction patterns that break standard bookkeeping equations."
        },
        {
          question: "Create a dynamic pivot table structure concept.",
          domain: "Aptitude",
          hint: "Define clean row metrics, column parameters, values calculations (SUM/COUNT), and filter parameters to analyze core datasets."
        }
      ]
    }
  },
  {
    id: "kpmg",
    name: "KPMG",
    tier: "Service",
    cardA: {
      requiredSkills: ["Audit basics", "Excel", "Analytics", "SQL basics"]
    },
    cardB: {
      testRounds: ["Written Analytical Test", "Interview Panel"],
      interviewQuestions: [
        {
          question: "How do you normalize structured tabular text data containing invalid rows?",
          domain: "Aptitude",
          hint: "Write script cleaners to strip null entries, resolve mixed date format layouts, and cast variable numeric rows safely."
        },
        {
          question: "Write an SQL query to track sequential transaction dates.",
          domain: "Coding",
          hint: "Utilize window functions such as LEAD or LAG partitioned by account IDs and ordered by transaction date fields."
        }
      ]
    }
  },
  {
    id: "dxc-technology",
    name: "DXC Technology",
    tier: "Service",
    cardA: {
      requiredSkills: ["Cloud basics", "Java", "IT support, Networking"]
    },
    cardB: {
      testRounds: ["Aptitude", "Technical Interview", "HR"],
      interviewQuestions: [
        {
          question: "What is DNS and how does domain name resolution work across networks?",
          domain: "CS Core",
          hint: "Trace checks from local host files to local DNS resolver, root server hits, TLD pointers, and authoritative name servers."
        },
        {
          question: "Explain exception handling blocks in Java.",
          domain: "CS Core",
          hint: "Discuss try, catch, and finally blocks. Emphasize finally executes regardless of exceptions to free memory resources."
        }
      ]
    }
  },
  {
    id: "ltimindtree",
    name: "LTIMindtree",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "Cloud", "SQL", "Aptitude"]
    },
    cardB: {
      testRounds: ["Coding Assessment", "Tech Interview", "Managerial"],
      interviewQuestions: [
        {
          question: "Explain multi-threading loops in Java and synchronization blocks.",
          domain: "CS Core",
          hint: "Explain how synchronized keywords lock resource methods, forcing concurrent threads to queue up to prevent race conditions."
        },
        {
          question: "Write an SQL query to isolate distinct customer records.",
          domain: "Coding",
          hint: "Use SELECT DISTINCT or utilize GROUP BY queries to filter out overlapping row entries."
        }
      ]
    }
  },
  {
    id: "mphasis",
    name: "Mphasis",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "Testing", "SQL", "Problem solving"]
    },
    cardB: {
      testRounds: ["Technical MCQ", "Coding Test", "Interview"],
      interviewQuestions: [
        {
          question: "Explain garbage collection processes inside the Java Virtual Machine.",
          domain: "CS Core",
          hint: "Discuss heap memory generations (Young, Old). GC runs in the background to free unreferenced objects to reclaim system memory."
        },
        {
          question: "How do you write a test script validating user login interfaces?",
          domain: "CS Core",
          hint: "Define inputs for happy and error paths. Find target input elements, dispatch click events, and assert correct routing responses."
        }
      ]
    }
  },
  {
    id: "hexaware",
    name: "Hexaware",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "Automation testing", "SQL", "Communication"]
    },
    cardB: {
      testRounds: ["Aptitude", "Automated Testing Principles", "Technical"],
      interviewQuestions: [
        {
          question: "What is Selenium WebDriver and how do you locate dynamic elements using XPath?",
          domain: "CS Core",
          hint: "Selenium drives browser operations automatically. Locate dynamic inputs using dynamic text matches like contains() or parent traversals."
        },
        {
          question: "Explain SQL indexing fields.",
          domain: "CS Core",
          hint: "Discuss B-Tree data indexing. Increases read querying performance dramatically, but introduces slight write overheads during updates."
        }
      ]
    }
  },
  {
    id: "persistent-systems",
    name: "Persistent Systems",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "Cloud", "DSA basics", "Backend development"]
    },
    cardB: {
      testRounds: ["Advanced Coding Test", "2x Technical Panels"],
      interviewQuestions: [
        {
          question: "Implement a basic binary search tree traversal routing.",
          domain: "Coding",
          hint: "Use recursion to write Pre-order (Root-L-R), In-order (L-Root-R), and Post-order (L-R-Root) print routines."
        },
        {
          question: "Explain REST API design best practices and HTTP response status codes.",
          domain: "CS Core",
          hint: "Use clear plural resource routes. Return 200 for success, 201 for creations, 400 for bad inputs, and 500 for server errors."
        }
      ]
    }
  },
  {
    id: "birlasoft",
    name: "Birlasoft",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "SQL", "Aptitude", "Communication"]
    },
    cardB: {
      testRounds: ["Written Test", "Technical Interview", "HR"],
      interviewQuestions: [
        {
          question: "Write a method that checks if two strings are anagrams of each other.",
          domain: "Coding",
          hint: "Clean and sort both input strings. Compare the final sorted character lists to verify they are identical."
        },
        {
          question: "Differentiate between local, instance, and static variables.",
          domain: "CS Core",
          hint: "Local variables live inside block scopes. Instance variables belong to specific object instantiations. Static variables exist class-wide."
        }
      ]
    }
  },
  {
    id: "virtusa",
    name: "Virtusa",
    tier: "Service",
    cardA: {
      requiredSkills: ["Java", "Banking domain basics", "SQL", "APIs"]
    },
    cardB: {
      testRounds: ["Code-Challenge", "BFSI Domain Tech Interview", "HR"],
      interviewQuestions: [
        {
          question: "Explain the security features needed to securely transmit transaction data over web service APIs.",
          domain: "CS Core",
          hint: "Enforce TLS encryption, apply digital signatures, incorporate API keys, and secure payload authentication via OAuth2 tokens."
        },
        {
          question: "Write an inner join query matching balances.",
          domain: "Coding",
          hint: "SELECT accounts.id, balances.amount FROM accounts INNER JOIN balances ON accounts.id = balances.account_id;"
        }
      ]
    }
  },

  // TIER 3: STARTUP & PRODUCT-TECH COMPANIES (10)
  {
    id: "flipkart",
    name: "Flipkart",
    tier: "Startup",
    cardA: {
      requiredSkills: ["DSA", "System Design", "Java/Python", "SQL", "Scalability"]
    },
    cardB: {
      testRounds: ["Machine Coding", "System Architecture", "Performance"],
      interviewQuestions: [
        {
          question: "Implement an in-memory inventory allocation service with strict concurrency bounds.",
          domain: "Coding",
          hint: "Utilize mutexes or concurrent maps to prevent race conditions during concurrent product reservation attempts."
        },
        {
          question: "Design a flash sale check-out backend system handling millions of requests per second.",
          domain: "System Design",
          hint: "Buffer incoming orders inside message queues like Kafka. De-couple checkouts from inventory tables using Redis counters."
        }
      ]
    }
  },
  {
    id: "swiggy",
    name: "Swiggy",
    tier: "Startup",
    cardA: {
      requiredSkills: ["DSA", "Backend dev", "Microservices", "APIs", "Python/Go"]
    },
    cardB: {
      testRounds: ["Functional Machine Coding", "Live Code Refactoring", "Systems"],
      interviewQuestions: [
        {
          question: "Design an assigned delivery fleet tracking controller application.",
          domain: "System Design",
          hint: "Utilize geospatial streaming. Push vehicle GPS pins into high-performance cache caches and query near neighbors iteratively."
        },
        {
          question: "Explain horizontal vs vertical scaling strategies for message queues under peak loads.",
          domain: "CS Core",
          hint: "Vertical scaling increases CPU sizes. Horizontal scaling splits queues across separate partition blocks to parallelize loads."
        }
      ]
    }
  },
  {
    id: "zomato",
    name: "Zomato",
    tier: "Startup",
    cardA: {
      requiredSkills: ["DSA", "System Design", "APIs", "Node.js", "SQL"]
    },
    cardB: {
      testRounds: ["2-Hour Coding Task", "Technical Review", "Scalability Panel"],
      interviewQuestions: [
        {
          question: "Design a localized restaurant discoverability engine utilizing spatial search metrics.",
          domain: "System Design",
          hint: "Utilize Geospatial index boundaries. Index targets using quad-trees or spatial tiles to fetch nearby matching entries instantly."
        },
        {
          question: "Implement an asynchronous batch notification worker stream.",
          domain: "Coding",
          hint: "Construct batch lists of alerts. Deliver requests concurrently utilizing queue systems that retry upon gateway failures."
        }
      ]
    }
  },
  {
    id: "razorpay",
    name: "Razorpay",
    tier: "Startup",
    cardA: {
      requiredSkills: ["Backend systems", "APIs", "Java/Python", "Security", "Payments domain"]
    },
    cardB: {
      testRounds: ["Machine Coding", "Core API Engineering", "Security/Fit"],
      interviewQuestions: [
        {
          question: "Design a transaction ledger auditing class that ensures transaction atomicity.",
          domain: "Coding",
          hint: "Create a double-entry balance validation loop that enforces debit/credit totals equal zero before flushing writes."
        },
        {
          question: "Explain how webhooks maintain secure event notifications and signature checks.",
          domain: "CS Core",
          hint: "Sign webhook payloads using secure hash keys. Target receivers must recalculate signatures to verify incoming authenticity."
        }
      ]
    }
  },
  {
    id: "phonepe",
    name: "PhonePe",
    tier: "Startup",
    cardA: {
      requiredSkills: ["Java", "Distributed systems", "Security", "APIs", "DSA"]
    },
    cardB: {
      testRounds: ["High-Speed Coding", "System Fault Tolerance", "Architecture"],
      interviewQuestions: [
        {
          question: "Implement a reliable cross-wallet transfer sequence handling concurrent racing conditions.",
          domain: "Coding",
          hint: "Lock accounts in strict ID order to prevent deadlock cycles, and process updates inside SQL database transactions."
        },
        {
          question: "Design an immutable logging layer for microservices systems.",
          domain: "System Design",
          hint: "Utilize append-only databases or distributed commit logs to log events synchronously across system boundaries."
        }
      ]
    }
  },
  {
    id: "freshworks",
    name: "Freshworks",
    tier: "Startup",
    cardA: {
      requiredSkills: ["SaaS", "JavaScript", "APIs", "Cloud", "Product thinking"]
    },
    cardB: {
      testRounds: ["Bug Patching Challenge", "UI Integration", "Architecture"],
      interviewQuestions: [
        {
          question: "Design a multi-tenant ticketing platform database indexing strategy.",
          domain: "System Design",
          hint: "Create composite index arrays combining tenant IDs with ticket status and date metrics to isolate query views cleanly."
        },
        {
          question: "Write a decoupled event emitter loop pattern in JavaScript.",
          domain: "Coding",
          hint: "Define maps tracking event string arrays. Expose on, off, and emit methods to register and execute callback functions."
        }
      ]
    }
  },
  {
    id: "meesho",
    name: "Meesho",
    tier: "Startup",
    cardA: {
      requiredSkills: ["DSA", "Python/Java", "Backend", "Scaling systems"]
    },
    cardB: {
      testRounds: ["Hackerrank", "Backend Engineering", "Scalability Interview"],
      interviewQuestions: [
        {
          question: "Design a dynamic supply-demand pricing service model engine.",
          domain: "System Design",
          hint: "Utilize message brokers feeding real-time click/order rates to workers, adjusting base margins based on localized queues."
        },
        {
          question: "Write an optimized search querying service layer filtering items by multi-attribute arrays.",
          domain: "Coding",
          hint: "Formulate database search queries dynamically utilizing array contains operators, and partition results by regional nodes."
        }
      ]
    }
  },
  {
    id: "cred",
    name: "CRED",
    tier: "Startup",
    cardA: {
      requiredSkills: ["System Design", "DSA", "Kotlin/Java", "Mobile + Backend"]
    },
    cardB: {
      testRounds: ["Machine Coding Architecture", "System Scalability Loop", "Leadership Fit"],
      interviewQuestions: [
        {
          question: "Design a highly secure credit card reward distribution manager engine.",
          domain: "Coding",
          hint: "Create double-ledger transaction hooks and manage token balances inside secure database partitions."
        },
        {
          question: "Explain consistency trade-offs using the CAP theorem in distributed cache systems.",
          domain: "CS Core",
          hint: "Explain Consistency vs Availability during partitions. Write-heavy queues choose consistency, while read cache limits choose availability."
        }
      ]
    }
  },
  {
    id: "groww",
    name: "Groww",
    tier: "Startup",
    cardA: {
      requiredSkills: ["Fintech basics", "Java/Python", "APIs", "SQL", "DSA"]
    },
    cardB: {
      testRounds: ["Machine Coding", "Core Data Structuring", "System Engineering"],
      interviewQuestions: [
        {
          question: "Design a real-time stock portfolio balancing and transaction history module.",
          domain: "Coding",
          hint: "Utilize relational transaction locks to record stock buys and update user holdings arrays atomically."
        },
        {
          question: "Optimize nested database querying layers preventing locking bottlenecks.",
          domain: "System Design",
          hint: "Utilize read replicas to handle general portfolio checks and offload transactional lock tasks to core nodes."
        }
      ]
    }
  },
  {
    id: "myntra",
    name: "Myntra",
    tier: "Startup",
    cardA: {
      requiredSkills: ["DSA", "Backend systems", "Java", "APIs", "UI basics"]
    },
    cardB: {
      testRounds: ["Algorithmic Coding", "Recommendation Microservice Design", "HR"],
      interviewQuestions: [
        {
          question: "Implement a trie-based prefix searching system for an e-commerce catalog auto-suggest box.",
          domain: "Coding",
          hint: "Store character references as children nodes in a Trie. Traverse matching sub-trees to pull top matching completions."
        },
        {
          question: "Design an image asset delivery layer matching device resolution types.",
          domain: "System Design",
          hint: "Utilize cloud CDNs with real-time compression transformations. Serve optimized format paths based on browser user-agents."
        }
      ]
    }
  }
];
