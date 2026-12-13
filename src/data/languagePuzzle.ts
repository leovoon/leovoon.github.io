import type { ColumnDef } from '@tanstack/react-table';

export type Locale = 'en' | 'zh';

export const columnKeys = [
  'language',
  'coreQuestion',
  'philosophy',
  'whereItRuns',
  'mentalModel',
] as const;

export type ColumnKey = (typeof columnKeys)[number];

export type LanguageRow = {
  id: string;
  language: string;
  coreQuestion: string;
  philosophy: string;
  whereItRuns: string;
  mentalModel: string;
};

export type PuzzleTile = {
  id: string;
  rowId: string;
  columnKey: ColumnKey;
  columnHeader: string;
  rowLabel: string;
  value: string;
};

type ColumnMeta = Array<{ key: ColumnKey; header: string }>;
type ColumnSizing = {
  size: number;
  minSize: number;
  maxSize: number;
};

const columnMetaByLocale: Record<Locale, ColumnMeta> = {
  en: [
    { key: 'language', header: 'Language' },
    { key: 'coreQuestion', header: 'Core Question' },
    { key: 'philosophy', header: 'Philosophy' },
    { key: 'whereItRuns', header: 'Where It Runs' },
    { key: 'mentalModel', header: 'Mental Model' },
  ],
  zh: [
    { key: 'language', header: '语言' },
    { key: 'coreQuestion', header: '核心问题' },
    { key: 'philosophy', header: '哲学' },
    { key: 'whereItRuns', header: '运行环境' },
    { key: 'mentalModel', header: '心智模型' },
  ],
};

const languageRowsByLocale: Record<Locale, LanguageRow[]> = {
  en: [
    {
      id: 'js',
      language: 'JS',
      coreQuestion: 'How can I express ideas and connect the world quickly?',
      philosophy: 'Free, flexible, product-minded',
      whereItRuns: 'Browser + Node.js runtime. Frontend runs in browsers; backend can run on Node.js, Bun, or Deno.',
      mentalModel: 'A browser stage that can also step into the server kitchen.',
    },
    {
      id: 'php',
      language: 'PHP',
      coreQuestion: 'How can I make a web page come alive quickly?',
      philosophy: 'Grassroots, practical, request-response',
      whereItRuns: 'On a web server, usually through PHP-FPM, an Apache module, CLI, or Laravel/Symfony worker modes.',
      mentalModel: 'The back kitchen of a web server: receive the request, cook the page, serve it out.',
    },
    {
      id: 'java',
      language: 'Java',
      coreQuestion: 'How can complex systems be maintained by organizations for years?',
      philosophy: 'Contracts, order, stability, scale',
      whereItRuns: 'On the JVM. Write Java, run on the Java Virtual Machine, and deploy to servers, older Android ecosystems, and enterprise systems.',
      mentalModel: 'A durable enterprise building running steadily inside the JVM.',
    },
    {
      id: 'rust',
      language: 'Rust',
      coreQuestion: 'How can I get close to the machine safely?',
      philosophy: 'Ownership, boundaries, responsibility',
      whereItRuns: 'Compiled native binary. It becomes machine code for operating systems, servers, embedded devices, and WebAssembly.',
      mentalModel: 'Going straight onto the machine battlefield, but wearing compiler armor.',
    },
    {
      id: 'zig',
      language: 'Zig',
      coreQuestion: 'How can I see the machine clearly?',
      philosophy: 'Transparent, explicit, low-magic',
      whereItRuns: 'Compiled native binary. Especially strong at cross-compilation across different operating systems and CPUs.',
      mentalModel: 'Facing the machine directly, like an engineer holding a clear map.',
    },
    {
      id: 'odin',
      language: 'Odin',
      coreQuestion: 'How can writing modern C feel comfortable?',
      philosophy: 'Data-oriented, pragmatic, high-performance',
      whereItRuns: 'Compiled native binary. Often used for games, graphics, tools, and system-level programs.',
      mentalModel: 'A high-performance workshop on the local machine, especially suited to games and graphics.',
    },
    {
      id: 'lean',
      language: 'Lean',
      coreQuestion: 'How can I know that what I am saying is true?',
      philosophy: 'Proof, trust, small gates',
      whereItRuns: 'Lean environment, compiler, and theorem prover. It mainly lives in proof environments; some programs can compile and run, but its core home is formal verification.',
      mentalModel: 'A proof laboratory, built less to run business logic and more to confirm that this is really true.',
    },
    {
      id: 'go',
      language: 'Go',
      coreQuestion: 'How can I run services simply, steadily, and concurrently?',
      philosophy: 'Simple, clear, concurrent, engineering-pragmatic',
      whereItRuns: 'Compiled native binary. Usually runs on servers, cloud, containers, CLIs, and infrastructure tooling, with a runtime and garbage collector.',
      mentalModel: 'A cloud service workshop: fewer language tricks, more steady delivery.',
    },
    {
      id: 'ocaml',
      language: 'OCaml',
      coreQuestion: 'How can types and functions compress complex logic into clear structure?',
      philosophy: 'Functional, type inference, immutable, logically clear',
      whereItRuns: 'Compiled native binary or bytecode. Common in compilers, static analysis, financial systems, DSLs, formal toolchains, and backend services.',
      mentalModel: 'A logic workshop that folds complex possibilities into clear types, then quietly transforms them with functions.',
    },
    {
      id: 'haskell',
      language: 'Haskell',
      coreQuestion: 'How can I make programs as pure, composable, and easy to reason about as possible?',
      philosophy: 'Pure functions, lazy evaluation, high abstraction, mathematical feel',
      whereItRuns: 'Compiled by GHC into native binaries, or run interactively through GHCi. Common in research, compilers, finance, DSLs, and highly abstract systems.',
      mentalModel: 'An abstraction monastery that keeps side effects behind type boundaries, leaving the core computation pure.',
    },
    {
      id: 'typescript',
      language: 'TypeScript',
      coreQuestion: 'How can I keep the creative speed of JS while seeing structural errors early?',
      philosophy: 'Gradual typing, engineering guardrails, maintainable freedom',
      whereItRuns: 'Does not run directly. It is usually compiled to JavaScript, then runs in browsers, Node.js, Bun, or Deno.',
      mentalModel: 'A removable skeleton for JS, keeping freedom from collapsing as the project grows.',
    },
    {
      id: 'ruby',
      language: 'Ruby',
      coreQuestion: 'How can programs express themselves elegantly and naturally, almost like language?',
      philosophy: 'Expressiveness, developer happiness, dynamic style, elegance, convention over configuration',
      whereItRuns: 'On the Ruby VM or interpreter. Common in Rails web apps, scripts, automation, and backend services.',
      mentalModel: "A web workshop where expression feels smooth and the language stays out of the person's way.",
    },
    {
      id: 'python',
      language: 'Python',
      coreQuestion: 'How can I turn ideas into programs quickly, clearly, and with little friction?',
      philosophy: 'Readability, simplicity, general-purpose use, glue language, beginner-friendly',
      whereItRuns: 'On the Python interpreter or runtime. Common in scripts, automation, data science, AI, backends, CLIs, teaching, and research.',
      mentalModel: 'A universal toolbox for quickly gluing together ideas, data, files, APIs, and models.',
    },
    {
      id: 'c',
      language: 'C',
      coreQuestion: 'How can I directly control hardware and memory with portable code?',
      philosophy: 'Trust the programmer; map closely to machine; explicit over implicit; pay only for what you use',
      whereItRuns: 'Compiles to native machine code for nearly every platform: embedded chips, OS kernels, game engines, and servers.',
      mentalModel: 'A telepathic camera obscura—capturing raw reality light onto memory.',
    },
    {
      id: 'cpp',
      language: 'C++',
      coreQuestion: 'How can I write zero-overhead abstractions that compile to bare-metal machine code while retaining full control?',
      philosophy: 'Zero-cost abstraction. You do not pay for what you do not use. Trust the programmer.',
      whereItRuns: 'Compiles to native machine code anywhere: OS kernels, game engines, embedded systems, browsers (via WebAssembly), high-frequency trading.',
      mentalModel: 'A high-level assembler with a type system: write close-to-the-metal logic with reusable, compile-time abstractions.',
    },
    {
      id: 'elixir',
      language: 'Elixir',
      coreQuestion: 'How can I build systems that survive failure and scale to millions of concurrent users without shared mutable state?',
      philosophy: 'Let it crash — processes fail in isolation and restart. Immutability and pattern matching. Developer productivity meets runtime resilience.',
      whereItRuns: 'Runs on the BEAM (Erlang virtual machine), originally built for telecom switches and now powering real-time web apps, IoT backends, and distributed services.',
      mentalModel: 'A hive of lightweight, isolated agents that pass immutable messages — when one falters, a supervisor restarts it, and the system continues humming.',
    },
    {
      id: 'lua',
      language: 'Lua',
      coreQuestion: 'How can I extend a larger application with a lightweight, portable scripting layer without bloating the host?',
      philosophy: 'Mechanisms, not policies. Small but powerful primitives. Embed-first portability.',
      whereItRuns: 'Embedded inside host applications (games, Redis, NGINX, Adobe tools) via a simple C API; also standalone on any platform with a C compiler.',
      mentalModel: 'A small mirror or glue: a minimal toolkit of tables, functions, and coroutines that you assemble to reflect and extend your host application.',
    },
    {
      id: 'swift',
      language: 'Swift',
      coreQuestion: 'How can I write native, safe, and expressive software across Apple platforms while avoiding memory unsafety and verbosity of C-based languages?',
      philosophy: 'Clarity over cleverness. Safety by default. Progressive disclosure — simple at surface, powerful at depth.',
      whereItRuns: 'Runs natively on macOS, iOS, watchOS, tvOS via Apple runtime. Also targets Linux, Windows, and WebAssembly.',
      mentalModel: 'A high-performance sports car with a smart copilot — automatic memory via ARC, fast failure on logic errors, with manual control only when necessary.',
    },
    {
      id: 'erlang',
      language: 'Erlang',
      coreQuestion: 'How can I build software that keeps running even when parts fail?',
      philosophy: 'Let it crash. Processes as units of isolation. Async message passing, not shared memory.',
      whereItRuns: 'BEAM VM on servers, embedded devices, multi-core machines. Powers telecom switches, WhatsApp, RabbitMQ, game servers.',
      mentalModel: 'Billiard balls: each process is a ball that never shares state, hits walls, and bounces back via message passing, with supervisors racking up new balls when one drops.',
    },
    {
      id: 'kotlin',
      language: 'Kotlin',
      coreQuestion: 'How can I write code that is safer than Java, more expressive than Java, and fully interoperable with it?',
      philosophy: 'No more NPE. Verbosity is failure. Interop over rewrite. Coroutines over callbacks.',
      whereItRuns: 'JVM, Android, browser (Kotlin/JS), native (Kotlin Native), iOS (via Kotlin Multiplatform).',
      mentalModel: 'Java that learned from all the ways Java could be dangerous: null separated at compile time, mutable state guarded by defaults, and extension functions that let you pretend the language belongs to you.',
    },
    {
      id: 'roc',
      language: 'Roc',
      coreQuestion: 'How can a language be fast, functional, and simple to reason about all at once?',
      philosophy: 'Functional, fast, approachable. Platform for programers: structural types, no runtime surprises, memory managed for you.',
      whereItRuns: 'Compiled native binary. Runs like Rust or Go binaries on servers, CLI tools, and apps; first release after eight years of development (2026-11-30).',
      mentalModel: 'A restaurant kitchen with a pure-recipe book: dishes never secretly change the stock, ingredients fit by shape, and the kitchen cleans itself.',
    },
    {
      id: 'julia',
      language: 'Julia',
      coreQuestion: 'How can I write like Python but run like C for numerical work?',
      philosophy: 'Scientific speed, dynamic feel, compiler-powered, multiple dispatch',
      whereItRuns: 'JIT-compiled through LLVM. Picks methods by argument types at runtime, then runs near C speed. Common in science, numerical research, and data-heavy computing.',
      mentalModel: 'A scientist wearing running shoes — thinking in a dynamic language while the machine sprints in C gear.',
    },
    {
      id: 'dafny',
      language: 'Dafny',
      coreQuestion: 'How can the code itself carry the proof that it is correct?',
      philosophy: 'Verification-aware, preconditions as contracts, Z3 proves, errors found at compile time',
      whereItRuns: 'A verifier built on the Z3 SMT solver, compiling to C#, Go, Java, Python, and JavaScript. Lives in formal verification and critical-logic work.',
      mentalModel: 'A building inspector who reads the blueprints with you: every promise in the contract is checked before a single wall is laid.',
    },
    {
      id: 'goose-lang',
      language: 'Goose',
      coreQuestion: 'How can systems code be memory-safe without a heap, a GC, or lifetime annotations?',
      philosophy: 'No heap, no GC, no lifetime annotations. Whole programs assigned to data stacks statically; scope exit frees with one store.',
      whereItRuns: 'Compiles to a single C file; a bundled TinyCC backend runs it with no build step. Targets where C++ or Rust would apply. New and in active development.',
      mentalModel: 'A hotel where the whole building is pre-assigned: when your stay ends, one mark frees the entire floor — no checkout queue, no janitor on call.',
    },
    {
      id: 'mk',
      language: 'Mk',
      coreQuestion: 'How can memory-safe ownership be checked without lifetime annotations?',
      philosophy: 'Small, memory-safe, explicit. Allocation, errors, and I/O are visible in every signature; the language fits an agent context window.',
      whereItRuns: 'Compiles through LLVM, with no C runtime. Runs on Windows and Linux x86_64; tools, servers, runtimes, and kernels.',
      mentalModel: 'A ledger where every transaction must be written out by hand — nothing moves in the shadows, so any reader can audit the whole book.',
    },
    {
      id: 'phil',
      language: 'Phil',
      coreQuestion: 'How can the promises between system parts be checked instead of assumed?',
      philosophy: 'Explicit rules about data, permissions, and communication, compiled into checked obligations.',
      whereItRuns: 'An open-source systems language in active development, led by a LangSec founder. Systems built from parts that pass data to each other.',
      mentalModel: 'A parts warehouse where every component ships with a signed warranty, and no new part docks unless it honors the old part\u2019s promises.',
    },
    {
      id: 'bend2',
      language: 'Bend 2',
      coreQuestion: 'How can AI-written code be mechanically verified while running at peak compute?',
      philosophy: 'Dependent types. App intents become laws in LAWS.bend; the compiler blocks any edit that breaks a law, so AI mistakes never merge.',
      whereItRuns: 'Compiles to fast CPU and GPU executables on the BendRT runtime. Parallelism by divide and conquer over thousands of cores. Bend 2.0 shipped September 2026.',
      mentalModel: 'A construction site with a physics lawbook: every edit is re-proven against the laws before a single beam is lifted.',
    },
    {
      id: 'truss',
      language: 'Truss',
      coreQuestion: 'How should a language be designed when the primary programmer is an agent?',
      philosophy: 'Designed for agent-written software, not human ergonomics. Apache-2.0 licensed.',
      whereItRuns: 'From finiteloop (Bret Taylor). Early stage; targets software where agents write and maintain the code.',
      mentalModel: 'A cockpit redesigned for a pilot who never sleeps: the instruments serve the machine\u2019s precision, not a human\u2019s comfort.',
    },
    {
      id: 'strata',
      language: 'Strata',
      coreQuestion: 'How can every edit an agent makes be checked before it is even saved?',
      philosophy: 'Code stored as a syntax tree; contracts as refinement types; an SMT solver proves what it can and a fuzzer covers the rest. Code with holes still checks.',
      whereItRuns: 'Experimental, pre-alpha, macOS Apple silicon only. Built for the agent workflow; runs via the strata CLI.',
      mentalModel: 'A live editor that grades homework as you write it — unfinished sentences still get feedback, so nothing wrong ever reaches the page.',
    },
    {
      id: 'spock',
      language: 'Spock',
      coreQuestion: 'How can product rules and interface behavior be checked together as one source of truth?',
      philosophy: 'One authority model for data, constraints, defaults, and operations; the experience contract stored separately; a prototype that can say no.',
      whereItRuns: 'A local prototype runtime with an authority backend and an Uhura client. Validates with spock check; contracts carry forward, runtime stays temporary.',
      mentalModel: 'One constitution for the whole household: the rules and the living arrangements are written in the same book, and the house refuses any change that breaks a law.',
    },
    {
      id: 'silk',
      language: 'Silk',
      coreQuestion: 'How can people and agents write code together under contracts everyone can read?',
      philosophy: 'The signature is the contract: every effect function states what it returns, how it can fail (!), and what it needs (?). One owner per value, no hidden heap, no garbage collector.',
      whereItRuns: 'Compiled native binary via LLVM, or straight to WebAssembly without it. Any host builds for macOS, Linux, Windows, and WASI. Compiler written in Silk, self-hosting. Alpha, built by Julia.',
      mentalModel: 'A kitchen where every dish arrives with a printed card — what it is, how it can burn, what it borrows — and the head chef hands over every tool by name, then takes it back.',
    },
    {
      id: 'pith',
      language: 'Pith',
      coreQuestion: 'How small can a server language stay while still carrying its whole stack?',
      philosophy: 'Python-shaped syntax, result types instead of exceptions, exhaustively checked enums, and green threads. The standard library is written in Pith itself, so the stack you debug is the stack you can read.',
      whereItRuns: 'Compiles to native code and hosts its own compiler. The roughly 51,000-line standard library implements TLS 1.3, HTTP/2, gRPC, the Postgres wire protocol, and a regex engine in Pith itself. Built for writing servers.',
      mentalModel: 'A ship whose engine room is written in the same ink as the bridge: when a pipe fails, you walk down and read the blueprint in the language you already speak.',
    },
  ],
  zh: [
    {
      id: 'js',
      language: 'JS',
      coreQuestion: '怎样快速表达和连接世界？',
      philosophy: '自由、灵活、产品感',
      whereItRuns: 'Browser + Node.js runtime。前端跑在浏览器，后端可跑在 Node.js、Bun、Deno',
      mentalModel: '浏览器舞台，也可以进服务器厨房',
    },
    {
      id: 'php',
      language: 'PHP',
      coreQuestion: '怎样让网页快速活起来？',
      philosophy: '草根、实用、request-response',
      whereItRuns: 'Web server 上，通常通过 PHP-FPM、Apache module、CLI，也可跑在 Laravel/Symfony worker 模式',
      mentalModel: 'Web server 的后厨，接请求、煮页面、端出去',
    },
    {
      id: 'java',
      language: 'Java',
      coreQuestion: '怎样让复杂系统长期被组织维护？',
      philosophy: '契约、秩序、稳定、规模化',
      whereItRuns: 'JVM 上。写 Java，跑在 Java Virtual Machine，可以部署在服务器、Android 旧生态、企业系统',
      mentalModel: 'JVM 这栋企业大楼里，稳定长期运转',
    },
    {
      id: 'rust',
      language: 'Rust',
      coreQuestion: '怎样安全地接近底层？',
      philosophy: '所有权、边界、责任',
      whereItRuns: 'Compiled native binary。编译成机器码，跑在 OS、server、embedded、WebAssembly',
      mentalModel: '直接上机器战场，但穿着编译器盔甲',
    },
    {
      id: 'zig',
      language: 'Zig',
      coreQuestion: '怎样清楚地看见机器？',
      philosophy: '透明、显式、少魔法',
      whereItRuns: 'Compiled native binary。也很强在 cross-compilation，能直接面向不同 OS/CPU',
      mentalModel: '直接面对机器，像拿着清晰地图的工程师',
    },
    {
      id: 'odin',
      language: 'Odin',
      coreQuestion: '怎样舒服地写现代 C？',
      philosophy: '数据导向、务实、高性能',
      whereItRuns: 'Compiled native binary。常用于游戏、图形、工具、系统级程序',
      mentalModel: '本地机器上的高性能工坊，特别适合游戏和图形',
    },
    {
      id: 'lean',
      language: 'Lean',
      coreQuestion: '怎样确定我说的是对的？',
      philosophy: '证明、可信、小门',
      whereItRuns: 'Lean environment / compiler / theorem prover。主要跑在证明环境里，也能编译执行部分程序，但核心场域是形式化验证',
      mentalModel: '证明实验室，主要不是为了跑业务，而是为了确认这是真的',
    },
    {
      id: 'go',
      language: 'Go',
      coreQuestion: '怎样把服务简单、稳定、并发地跑起来？',
      philosophy: '简单、清楚、并发、工程务实',
      whereItRuns: 'Compiled native binary。通常跑在 server、cloud、container、CLI、infra tooling，也有 runtime 和 garbage collector',
      mentalModel: '云端服务车间，少一点语言花样，多一点稳定交付',
    },
    {
      id: 'ocaml',
      language: 'OCaml',
      coreQuestion: '怎样用类型和函数，把复杂逻辑压成清晰结构？',
      philosophy: '函数式、类型推理、不可变、逻辑清晰',
      whereItRuns: 'Compiled native binary 或 bytecode。常见于编译器、静态分析、金融系统、DSL、形式化工具链，也可用于后端服务',
      mentalModel: '逻辑工坊，把复杂可能性折成清楚的类型，再用函数安静地转换',
    },
    {
      id: 'haskell',
      language: 'Haskell',
      coreQuestion: '怎样让程序尽可能纯、可组合、可推理？',
      philosophy: '纯函数、惰性求值、高抽象、数学感',
      whereItRuns: 'GHC 编译成 native binary，或通过 GHCi 交互运行。常见于研究、编译器、金融、DSL、高抽象系统',
      mentalModel: '抽象修道院，把副作用关进类型边界，让核心计算保持纯净',
    },
    {
      id: 'typescript',
      language: 'TypeScript',
      coreQuestion: '怎样保留 JS 的创造速度，同时提前看见结构错误？',
      philosophy: '渐进类型、工程护栏、可维护的自由',
      whereItRuns: '不直接运行，通常先编译成 JavaScript，再跑在 Browser、Node.js、Bun、Deno',
      mentalModel: '给 JS 加一副可拆卸骨架，让自由在项目变大后不塌掉',
    },
    {
      id: 'ruby',
      language: 'Ruby',
      coreQuestion: '怎样让程序像自然语言一样优雅、顺手地表达？',
      philosophy: '表达力、开发者幸福感、动态、优雅、约定优于配置',
      whereItRuns: 'Ruby VM / interpreter 上。常见于 Rails web app、脚本、自动化、后端服务',
      mentalModel: '一间表达顺手的 web 工坊，语言尽量不挡住人的思路',
    },
    {
      id: 'python',
      language: 'Python',
      coreQuestion: '怎样用清楚、低阻力的方式，把想法快速变成程序？',
      philosophy: '可读性、简洁、通用、胶水语言、学习友好',
      whereItRuns: 'Python interpreter / runtime 上。常见于脚本、自动化、数据科学、AI、后端、CLI、教学、科研',
      mentalModel: '万能工具箱，把想法、数据、文件、API 和模型快速粘起来',
    },
    {
      id: 'c',
      language: 'C',
      coreQuestion: '怎样直接控制硬件和内存，用可移植的代码？',
      philosophy: '信任程序员；贴近机器；显式优于隐式；只用必要的',
      whereItRuns: '编译成本地机器码，适用于几乎所有平台：嵌入式芯片、OS内核、游戏引擎、服务器',
      mentalModel: '一台原始相机暗房——把真实世界直接映射到内存上',
    },
    {
      id: 'cpp',
      language: 'C++',
      coreQuestion: '怎样写出零开销抽象，又能编译成裸机代码，同时完全控制内存和并发？',
      philosophy: '零成本抽象。不为不用的东西付费。信任程序员。',
      whereItRuns: '编译成本地机器码，运行在任何地方：OS内核、游戏引擎、嵌入式系统、浏览器（通过WebAssembly）、高频交易',
      mentalModel: '一个有类型系统的高级汇编器：你写贴近硬件的逻辑，同时拥有可复用的编译时抽象',
    },
    {
      id: 'elixir',
      language: 'Elixir',
      coreQuestion: '怎样构建一个即使部分失败也能继续运行的系统，同时扩展到百万并发用户？',
      philosophy: '让它崩溃——进程独立失败并重启。不变性和模式匹配消除一类bug。监督树创造自愈系统',
      whereItRuns: '运行在BEAM（Erlang虚拟机）上，最初为电信交换机设计，现在驱动实时Web应用、IoT后端和需要高可用性的分布式服务',
      mentalModel: '一个由轻量级、隔离代理组成的蜂巢，它们传递不可变消息——当一只失败时，监督者重启它，系统继续嗡嗡作响',
    },
    {
      id: 'lua',
      language: 'Lua',
      coreQuestion: '怎样用轻量、可移植的脚本层扩展更大的应用程序，同时不给宿主膨胀？',
      philosophy: '机制而非策略。小而强大的原语。嵌入优先的可移植性',
      whereItRuns: '嵌入宿主应用程序（游戏、Redis、NGINX、Adobe工具）通过简单的C API；也可以在任何有C编译器的平台上独立运行',
      mentalModel: '一面小镜子或胶水：一个由表、函数和协程组成的最小工具包，你用它来组装和扩展宿主应用程序',
    },
    {
      id: 'swift',
      language: 'Swift',
      coreQuestion: '怎样在Apple平台上编写原生、安全、富有表现力的软件，同时避免C语言家族的不安全和冗长？',
      philosophy: '清晰胜过聪明。默认安全，有逃生舱。渐进式披露——表面简单，深处强大',
      whereItRuns: '在macOS、iOS、watchOS、tvOS上原生运行。也支持Linux、Windows和WebAssembly',
      mentalModel: '一辆高性能跑车配智能副驾驶——ARC自动处理内存，逻辑错误快速失败，只有在绝对必要时才允许手动控制',
    },
    {
      id: 'erlang',
      language: 'Erlang',
      coreQuestion: '怎样构建即使部分失败也能继续运行的软件？',
      philosophy: '让它崩溃。进程作为隔离单元。异步消息传递，不共享内存。监督重启胜过防御性编码',
      whereItRuns: 'BEAM虚拟机，运行在各种服务器、嵌入式设备、多核机器上。驱动电信交换机、WhatsApp、RabbitMQ、游戏服务器',
      mentalModel: '台球：每个进程是一个不与他人共享状态的球，撞到墙后通过消息传递反弹回来，监督者在球掉落时重新摆好',
    },
    {
      id: 'kotlin',
      language: 'Kotlin',
      coreQuestion: '怎样写出比Java更安全、更富有表现力，又完全兼容Java的代码？',
      philosophy: '不再有NPE。冗长是失败。互操作胜过重写。协程胜过回调',
      whereItRuns: 'JVM、Android、浏览器（Kotlin/JS）、原生（Kotlin Native）、iOS（通过Kotlin Multiplatform）',
      mentalModel: '一个从Java的危险中吸取教训的Java：编译时分离null，默认守卫可变状态，扩展函数让你感觉这门语言属于你',
    },
    {
      id: 'roc',
      language: 'Roc',
      coreQuestion: '怎样让一门语言同时做到快、函数式、又容易推理？',
      philosophy: '函数式、快速、亲和。为程序员打造的平台：结构类型、没有运行时意外、内存自动管理',
      whereItRuns: '编译成本地二进制。像 Rust/Go 一样跑在服务器、CLI 工具和应用程序上；八年开发后的首个版本（2026-11-30）',
      mentalModel: '一间按纯菜谱运营的厨房：菜绝不会偷偷改动高汤，食材按形状匹配，厨房还会自己收拾',
    },
    {
      id: 'julia',
      language: 'Julia',
      coreQuestion: '怎样写得像 Python、跑得像 C 一样快做科学计算？',
      philosophy: '科学计算速度、动态语感、编译器加持、多重分派',
      whereItRuns: '通过 LLVM JIT 编译，按参数类型选方法，速度接近 C。常见于科学计算、数值研究和数据密集型工作',
      mentalModel: '穿着跑鞋的科学家——用动态语言思考，机器却以 C 的速度冲刺',
    },
    {
      id: 'dafny',
      language: 'Dafny',
      coreQuestion: '怎样让代码自己携带"它是正确的"证明？',
      philosophy: '验证感知语言。前置后置条件和循环不变式与代码同写，Z3 求解器证明，逻辑错误在编译期就被抓住',
      whereItRuns: '基于 Z3 SMT 求解器的验证器，可编译到 C#、Go、Java、Python、JavaScript。活在形式化验证和关键逻辑领域',
      mentalModel: '一位和你一起读蓝图的验房师：合约里的每个承诺，在一块砖砌下去之前就被检查',
    },
    {
      id: 'goose-lang',
      language: 'Goose',
      coreQuestion: '怎样在没有堆、没有 GC、没有生命周期标注的情况下做到内存安全？',
      philosophy: '无堆、无 GC、无生命周期标注。整个程序静态分配到数据栈，离开作用域一次写入即释放',
      whereItRuns: '编译成单个 C 文件，内置 TinyCC 后端无需构建步骤即可运行。瞄准 C++/Rust 的场景，新项目仍在积极开发',
      mentalModel: '一栋整体预分配的旅馆：你退房时，一个记号就释放整层楼——没有结账队伍，也没有随叫随到的清洁工',
    },
    {
      id: 'mk',
      language: 'Mk',
      coreQuestion: '怎样不用生命周期标注就检查内存安全的所有权？',
      philosophy: '小而内存安全、显式。分配、错误、I/O 都写在每个函数签名里，语言体量适合放进 agent 的上下文窗口',
      whereItRuns: '通过 LLVM 编译，无 C runtime。跑在 Windows 和 Linux x86_64，用于工具、服务器、运行时和内核',
      mentalModel: '一本每笔交易都必须手写的账本——没有任何影子操作，任何人都能审计整本账',
    },
    {
      id: 'phil',
      language: 'Phil',
      coreQuestion: '怎样让系统各部分之间的承诺被检查，而不是被假设？',
      philosophy: '把数据、权限、通信的规则显式化，编译成被检查的义务',
      whereItRuns: '开源系统语言，积极开发中，由 LangSec 创始人 lead。面向由部件互相传递数据的系统',
      mentalModel: '一个零件仓库：每个组件出厂都带签署的保修书，新零件不遵守旧零件的承诺就无法对接',
    },
    {
      id: 'bend2',
      language: 'Bend 2',
      coreQuestion: '怎样让 AI 写的代码既被机械验证，又能跑到峰值算力？',
      philosophy: '依赖类型。应用意图变成 LAWS.bend 里的法则，编译器拦截任何破坏法则的修改，AI 的错误永远不会被合并',
      whereItRuns: '在 BendRT runtime 上编译成快速 CPU/GPU 可执行文件，靠分治在数千核心上并行。Bend 2.0 于 2026 年 9 月发布',
      mentalModel: '一本施工场地的物理法则手册：每次修改都要先对着法则重新证明，才允许吊起一根梁',
    },
    {
      id: 'truss',
      language: 'Truss',
      coreQuestion: '当主要的程序员是 agent 时，语言应该怎样设计？',
      philosophy: '为 agent 写的软件设计，而不是为人类工效优化。Apache-2.0 授权',
      whereItRuns: '来自 finiteloop（Bret Taylor）。早期阶段，面向由 agent 编写和维护的代码',
      mentalModel: '为不睡觉的飞行员重新设计的驾驶舱：仪表服务于机器的精确，而不是人的舒适',
    },
    {
      id: 'strata',
      language: 'Strata',
      coreQuestion: '怎样让 agent 的每一次修改在保存之前就被检查？',
      philosophy: '代码以语法树存储；契约是 refinement type；SMT 求解器证明能证明的，fuzzer 补上其余。有洞的代码也能通过检查',
      whereItRuns: '实验性、pre-alpha、仅 macOS Apple silicon。为 agent 工作流设计，通过 strata CLI 运行',
      mentalModel: '一个边写边批改作业的老师——没写完的句子也会得到反馈，错误永远到不了页面上',
    },
    {
      id: 'spock',
      language: 'Spock',
      coreQuestion: '怎样让产品规则和界面行为作为唯一事实来源被一起检查？',
      philosophy: '一个权威模型承载数据、约束、默认值和操作；体验契约单独存储；原型可以说"不"',
      whereItRuns: '本地原型运行时，含 authority backend 和 Uhura client。用 spock check 验证；契约可以带进生产，运行时保持临时',
      mentalModel: '整个家庭的同一部宪法：规则和生活安排写在同一本书里，任何违反法则的改动都会被房子拒绝',
    },
    {
      id: 'silk',
      language: 'Silk',
      coreQuestion: '怎样让人和 agent 在双方都读得懂的契约下一起写代码？',
      philosophy: '签名即契约：每个 effect 函数都写明返回什么、怎样失败（!）、需要什么（?）。每个值只有一个拥有者，没有隐藏堆，没有 GC',
      whereItRuns: '通过 LLVM 编译成本地二进制，或不经 LLVM 直接编到 WebAssembly。任何 host 都能为 macOS、Linux、Windows、WASI 构建。编译器用 Silk 写成、自举。Alpha，由 Julia 打造',
      mentalModel: '一间每道菜都附卡片的厨房——是什么、会怎么糊、借了什么——主厨按名字把工具交出去，再按名字收回来',
    },
    {
      id: 'pith',
      language: 'Pith',
      coreQuestion: '一门服务器语言能多小，却仍然扛得住整套栈？',
      philosophy: 'Python 形状的语法、用 result 类型代替异常、穷举检查的 enum、green thread 并发。标准库用 Pith 本身写成，要调试的栈就是能读懂的栈',
      whereItRuns: '编译成本地代码，自己托管自己的编译器。约 5.1 万行的标准库用 Pith 本身实现 TLS 1.3、HTTP/2、gRPC、Postgres 线路协议和正则引擎。专为写服务器而生',
      mentalModel: '一艘引擎舱和舰桥用同一种墨水写成的船：管道坏了，走下去就能用你本来说的语言读图纸',
    },
  ],
};

const columnSizingByKey = {
  language: {
    size: 118,
    minSize: 88,
    maxSize: 180,
  },
  coreQuestion: {
    size: 270,
    minSize: 178,
    maxSize: 440,
  },
  philosophy: {
    size: 208,
    minSize: 150,
    maxSize: 340,
  },
  whereItRuns: {
    size: 360,
    minSize: 220,
    maxSize: 560,
  },
  mentalModel: {
    size: 315,
    minSize: 200,
    maxSize: 500,
  },
} as const satisfies Record<ColumnKey, ColumnSizing>;

export const languageCount = languageRowsByLocale.en.length;
export const cellCount = languageCount * columnKeys.length;

export function getColumnMeta(locale: Locale): ColumnMeta {
  return columnMetaByLocale[locale];
}

export function getLanguageRows(locale: Locale): LanguageRow[] {
  return languageRowsByLocale[locale];
}

export function getColumns(locale: Locale): ColumnDef<LanguageRow>[] {
  return getColumnMeta(locale).map((column) => ({
    accessorKey: column.key,
    header: column.header,
    ...columnSizingByKey[column.key],
  }));
}

export function makeCellId(rowId: string, columnKey: ColumnKey): string {
  return `${rowId}.${columnKey}`;
}

export function buildPuzzleTiles(locale: Locale): PuzzleTile[] {
  return getLanguageRows(locale).flatMap((row) =>
    getColumnMeta(locale).map((column) => ({
      id: makeCellId(row.id, column.key),
      rowId: row.id,
      columnKey: column.key,
      columnHeader: column.header,
      rowLabel: row.language,
      value: row[column.key],
    })),
  );
}
