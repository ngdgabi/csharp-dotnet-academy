window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "cs-01",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Helló, C# 13 & .NET 9!",
      "en": "Hello, C# 13 & .NET 9!",
      "zh": "你好，C# 13 与 .NET 9！"
    },
    "summary": {
      "hu": "Top-level statements, szöveginterpoláció és a villámgyors `dotnet run` munkafolyamat.",
      "en": "Top-level statements, string interpolation, and the clean `dotnet run` workflow.",
      "zh": "顶级语句、字符串插值与现代 `dotnet run` 开发流。"
    },
    "agenticNote": {
      "hu": "Kapcsold be a `<Nullable>enable</Nullable>` és `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>` opciókat a `.csproj`-ban, hogy az ágensek nulla figyelmeztetéssel szállítsanak!",
      "en": "Enable `<Nullable>enable</Nullable>` and `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>` in `.csproj` for zero-warning agent code!",
      "zh": "在 `.csproj` 中开启 `<Nullable>enable</Nullable>` 与 `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>`，强制智能体零警告交付！"
    },
    "code": "string lang = \"C# 13\";\nstring msg = $\"Hello from {lang} on .NET 9!\";\nConsole.WriteLine(msg);",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "lang",
            "v": "\"C# 13\" (non-null string)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "C# 13-ban a top-level statements felesleges `Main` boilerplate nélkül indítanak.",
          "en": "Top-level statements remove ceremony while still compiling to a real static `Main`.",
          "zh": "顶级语句省去冗长样板，底层仍编译为标准静态 `Main`。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "msg",
            "v": "\"Hello from C# 13 on .NET 9!\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `$\"...\"` interpoláció fordítási időben optimalizált `DefaultInterpolatedStringHandler`-t használ.",
          "en": "`$\"...\"` lowers to a high-speed `DefaultInterpolatedStringHandler`.",
          "zh": "`$\"...\"` 编译为高性能插值处理器，大幅减少临时分配。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "exit",
            "v": "0"
          }
        ],
        "out": [
          "Hello from C# 13 on .NET 9!"
        ],
        "explain": {
          "hu": "A `dotnet build && dotnet test` másodpercek alatt ellenőrzi a teljes megoldást.",
          "en": "`dotnet build && dotnet test` verifies the entire solution in seconds.",
          "zh": "`dotnet build && dotnet test` 几秒内完成全量编译与测试。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik két `.csproj` beállítás teszi legbiztonságosabbá a C# 13 kódot AI ágensek számára?",
        "en": "Which two `.csproj` flags give the strongest compile-time guardrails for C# 13 agents?",
        "zh": "哪两项 `.csproj` 配置能为 C# 13 智能体提供最强编译期护栏？"
      },
      "opts": [
        {
          "hu": "`<Nullable>enable</Nullable>` és `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>`",
          "en": "`<Nullable>enable</Nullable>` and `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>`",
          "zh": "`<Nullable>enable</Nullable>` 与 `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>`"
        },
        {
          "hu": "`<Nullable>disable</Nullable>`",
          "en": "`<Nullable>disable</Nullable>`",
          "zh": "`<Nullable>disable</Nullable>`"
        },
        {
          "hu": "`<DebugType>none</DebugType>`",
          "en": "`<DebugType>none</DebugType>`",
          "zh": "`<DebugType>none</DebugType>`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A nullability-figyelmeztetések fordítási hibává emelése már build-időben kiszűri a `NullReferenceException` eseteit.",
        "en": "Promoting nullability warnings to errors eliminates `NullReferenceException` bugs at build time.",
        "zh": "将可空警告升级为错误可在编译期消灭绝大多数 `NullReferenceException`。"
      }
    }
  },
  {
    "id": "cs-02",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Nullable típusok (`int?` és `string?`)",
      "en": "Nullable Types (`int?` & Nullable Reference Types)",
      "zh": "可空类型（`int?` 与可空引用类型）"
    },
    "summary": {
      "hu": "A `null` explicit megjelenítése a típusrendszerben — `int?` vs `0` tisztán.",
      "en": "Explicit `null` modeling in the type system—cleanly separating `null` from `0`.",
      "zh": "在类型系统中显式表达 `null`，彻底区分缺失值与 `0`。"
    },
    "agenticNote": {
      "hu": "Soha ne használj vakon `temp ?? 0`-t hőmérséklet-rangsorolás előtt — mindig ellenőrizd `temp is int t`-vel!",
      "en": "Never blindly write `temp ?? 0` before ranking temperatures—pattern-match with `temp is int t`!",
      "zh": "温度排名之前绝不要盲写 `temp ?? 0`，务必用 `temp is int t` 显式匹配！"
    },
    "code": "int? hill = 0;\nint? lake = null;\nConsole.WriteLine(hill is int h ? $\"Hill: {h}C\" : \"Hill: OFFLINE\");\nConsole.WriteLine(lake is int l ? $\"Lake: {l}C\" : \"Lake: OFFLINE\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "hill",
            "v": "Nullable<int>(0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `hill` valódi `0°C` mérést tartalmaz, tehát `hill.HasValue == true`.",
          "en": "`hill` holds a real `0°C` reading (`HasValue == true`).",
          "zh": "`hill` 持有真实 `0°C` 读数（`HasValue == true`）。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "pattern",
            "v": "hill is int h -> true (h=0)"
          }
        ],
        "out": [
          "Hill: 0C"
        ],
        "explain": {
          "hu": "Az `is int h` egy lépésben ellenőriz és kicsomagol egy nem-null `int` változóba.",
          "en": "`is int h` checks non-null and unwraps `h` in one clean expression.",
          "zh": "`is int h` 一步完成非空判定与拆箱绑定。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "lake",
            "v": "null -> OFFLINE"
          }
        ],
        "out": [
          "Hill: 0C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "A `lake` értéke `null`, ezért tisztán `OFFLINE` íródik ki.",
          "en": "`lake` is `null`, printing `Lake: OFFLINE` accurately.",
          "zh": "`lake` 为 `null`，准确打印离线状态。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit eredményez a `lake is int val` kifejezés, ha `int? lake = 0;`?",
        "en": "What does `lake is int val` evaluate to when `int? lake = 0;`?",
        "zh": "当 `int? lake = 0;` 时，`lake is int val` 的结果是什么？"
      },
      "opts": [
        {
          "hu": "`true`, és `val` értéke `0` lesz",
          "en": "`true`, binding `val = 0`",
          "zh": "`true`，且 `val` 绑定为 `0`"
        },
        {
          "hu": "`false`, mert 0 hamis",
          "en": "`false`, because 0 is falsy",
          "zh": "`false`，因为 0 为假"
        },
        {
          "hu": "`NullReferenceException`",
          "en": "`NullReferenceException`",
          "zh": "`NullReferenceException`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A C# `is int val` típus-mintaillesztés kizárólag `null` esetén ad `false`-t, így a `0` mindig megmarad.",
        "en": "C# `is int val` returns `false` only on `null`, preserving `0` faithfully.",
        "zh": "C# 的 `is int val` 模式仅在 `null` 时返回 `false`，完整保留 `0`。"
      }
    }
  },
  {
    "id": "cs-03",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Modern `switch` kifejezések és mintaillesztés",
      "en": "Pattern Matching & `switch` Expressions",
      "zh": "现代 `switch` 表达式与模式匹配"
    },
    "summary": {
      "hu": "Tömör, kimerítő relációs és tulajdonság-alapú mintaillesztés.",
      "en": "Concise relational, property, and list patterns with exhaustiveness checks.",
      "zh": "简洁的关系模式、属性模式与完备性检查。"
    },
    "agenticNote": {
      "hu": "A `switch` kifejezés minden ága fordítási időben ellenőrzött — remek választás ágens-útválasztáshoz!",
      "en": "Compiler-checked `switch` expressions make agent tool routing crisp and bug-resistant!",
      "zh": "编译器检查完备性的 `switch` 表达式非常适合编写智能体路由表！"
    },
    "code": "static string Classify(int? temp) => temp switch\n{\n    null => \"OFFLINE\",\n    <= 0 => $\"FREEZING ({temp}C)\",\n    > 30 => $\"HEAT ({temp}C)\",\n    _ => $\"MILD ({temp}C)\"\n};\n\nConsole.WriteLine(Classify(0));\nConsole.WriteLine(Classify(null));",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "arm 1",
            "v": "null -> OFFLINE"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az első ág expliciten kezeli a `null` esetet.",
          "en": "The first arm explicitly handles `null`.",
          "zh": "第一分支显式拦截 `null`。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "arm 2",
            "v": "<= 0 -> FREEZING"
          }
        ],
        "out": [
          "FREEZING (0C)"
        ],
        "explain": {
          "hu": "A relációs `<= 0` minta elkapja a 0°C-os és negatív értékeket is.",
          "en": "Relational pattern `<= 0` matches freezing temps including `0°C`.",
          "zh": "关系模式 `<= 0` 准确匹配零度及零下温度。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "null",
            "v": "OFFLINE"
          }
        ],
        "out": [
          "FREEZING (0C)",
          "OFFLINE"
        ],
        "explain": {
          "hu": "A `_` eldobó ág biztosítja a kimerítő lefedettséget.",
          "en": "The discard arm `_` guarantees total coverage.",
          "zh": "兜底分支 `_` 保障穷举覆盖。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen előnye van a C# `switch` kifejezésnek a régi `switch` utasítással szemben?",
        "en": "What advantage do C# `switch` expressions have over legacy `switch` statements?",
        "zh": "C# `switch` 表达式相比传统 `switch` 语句有何优势？"
      },
      "opts": [
        {
          "hu": "Tömör, értéket ad vissza, nincs `break` boilerplate és a fordító ellenőrzi a lefedettséget",
          "en": "Returns a value directly, drops `break` boilerplate, and warns on non-exhaustive cases",
          "zh": "直接返回值、告别 `break` 样板，并由编译器检查完备性"
        },
        {
          "hu": "Csak `int` típusra működik",
          "en": "Works on `int` only",
          "zh": "仅支持 `int`"
        },
        {
          "hu": "Kikapcsolja a típusellenőrzést",
          "en": "Disables type checks",
          "zh": "关闭类型检查"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `switch` kifejezés a modern C# egyik legolvashatóbb és legbiztonságosabb szerkezete.",
        "en": "`switch` expressions are a cornerstone of clean, declarative modern C#.",
        "zh": "`switch` 表达式是现代声明式 C# 的核心利器。"
      }
    }
  },
  {
    "id": "cs-04",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`record` típusok és megváltoztathatatlan `with` klónozás",
      "en": "Immutable `record` Types & `with` Expressions",
      "zh": "不可变 `record` 记录类型与 `with` 表达式"
    },
    "summary": {
      "hu": "Érték-alapú egyenlőség, tömör konstruktor és nem-destruktív állapotmódosítás.",
      "en": "Value equality, primary constructors, and non-destructive `with` updates.",
      "zh": "自带值相等语义、主构造函数与非破坏性 `with` 拷贝更新。"
    },
    "agenticNote": {
      "hu": "Használj `sealed record` DTO-kat az ágens-üzenetekhez és MCP bemenetekhez: 1 sorban immutable és érték-összehasonlítható!",
      "en": "Use `sealed record` DTOs for agent messages and MCP payloads: immutable with value equality in 1 line!",
      "zh": "使用 `sealed record` 建模智能体消息与 MCP 载荷，一行代码兼具不可变性与值相等！"
    },
    "code": "public sealed record Station(string Name, int? TempC);\n\nvar s1 = new Station(\"Park\", -2);\nvar s2 = s1 with { TempC = 0 };\nConsole.WriteLine($\"{s1} | {s2} | same={s1 == s2}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "record",
            "v": "immutable + value equality"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen sor generál konstruktort, `init`-only tulajdonságokat, `ToString()`-et és `Equals()`-t.",
          "en": "One line generates constructor, `init`-only properties, `ToString()`, and value `Equals()`.",
          "zh": "一行代码自动生成构造函数、只读初始化属性、`ToString()` 与值比较。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "with",
            "v": "non-destructive clone"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `with` új példányt hoz létre csak a `TempC` módosításával — `s1` érintetlen marad!",
          "en": "`with` creates a fresh copy updating only `TempC` while leaving `s1` untouched!",
          "zh": "`with` 生成新实例仅更新 `TempC`，原对象 `s1` 保持不变！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "same",
            "v": "False"
          }
        ],
        "out": [
          "Station { Name = Park, TempC = -2 } | Station { Name = Park, TempC = 0 } | same=False"
        ],
        "explain": {
          "hu": "Szálbiztos, tiszta adatmodellezés.",
          "en": "Thread-safe, declarative data modeling.",
          "zh": "天生线程安全的声明式数据模型。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit tesz a `var s2 = s1 with { TempC = 0 };` kifejezés C# `record` esetén?",
        "en": "What does `var s2 = s1 with { TempC = 0 };` do on a C# `record`?",
        "zh": "对 C# `record` 执行 `var s2 = s1 with { TempC = 0 };` 会发生什么？"
      },
      "opts": [
        {
          "hu": "Új `Station` példányt készít `TempC = 0` értékkel anélkül, hogy módosítaná `s1`-et",
          "en": "Creates a new `Station` copy with `TempC = 0` without mutating `s1`",
          "zh": "创建 `TempC = 0` 的全新副本，绝不修改原对象 `s1`"
        },
        {
          "hu": "Helyben felülírja `s1.TempC`-t",
          "en": "Mutates `s1.TempC` in place",
          "zh": "原地修改 `s1.TempC`"
        },
        {
          "hu": "Törli `s1`-et a memóriából",
          "en": "Deletes `s1` from memory",
          "zh": "立即销毁 `s1`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A nem-destruktív `with` másolás tökéletes párhuzamos és funkcionális állapotátmenetekhez.",
        "en": "Non-destructive `with` expressions make concurrent state transitions safe and readable.",
        "zh": "非破坏性 `with` 更新让并发状态流转安全直观。"
      }
    }
  },
  {
    "id": "cs-05",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Kollekció-kifejezések (`[...]`) és `ReadOnlySpan`",
      "en": "C# 12/13 Collection Expressions (`[...]`) & Spans",
      "zh": "C# 12/13 集合表达式 (`[...]`) 与 Span"
    },
    "summary": {
      "hu": "Egységes `[1, 2, ..other]` szintaxis és C# 13 `params ReadOnlySpan<T>` allokációmentes hívások.",
      "en": "Unified `[1, 2, ..other]` syntax and C# 13 allocation-free `params ReadOnlySpan<T>`.",
      "zh": "统一的 `[1, 2, ..other]` 语法与 C# 13 零分配 `params ReadOnlySpan<T>`。"
    },
    "agenticNote": {
      "hu": "A C# 13 `params ReadOnlySpan<T>` megszünteti a rejtett tömb-allokációkat gyakran hívott naplózó és eszköz-metódusokban!",
      "en": "C# 13 `params ReadOnlySpan<T>` removes hidden array allocations on hot logging and tool helpers!",
      "zh": "C# 13 的 `params ReadOnlySpan<T>` 消除了高频日志与工具辅助函数的隐式数组堆分配！"
    },
    "code": "static int Sum(params ReadOnlySpan<int> nums)\n{\n    int total = 0;\n    foreach (int n in nums) total += n;\n    return total;\n}\n\nint[] baseVals = [-7, -2];\nint[] all = [..baseVals, 9];\nConsole.WriteLine($\"sum={Sum(all)}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "C# 13",
            "v": "params ReadOnlySpan<int>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "C# 13-ban a `params` már `ReadOnlySpan<T>`-vel is működik, nulla heap-foglalással!",
          "en": "C# 13 allows `params ReadOnlySpan<T>`, eliminating temporary array allocations!",
          "zh": "C# 13 支持 `params ReadOnlySpan<T>`，避免临时堆数组分配！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "spread",
            "v": "[..baseVals, 9]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `..` spread operátor tisztán összefűz tömböket és listákat.",
          "en": "The `..` spread operator composes collections concisely.",
          "zh": "`..` 展开运算符简洁拼接集合。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "sum",
            "v": "0"
          }
        ],
        "out": [
          "sum=0"
        ],
        "explain": {
          "hu": "Modern, gyors és kifejező C# 13 szintaxis.",
          "en": "Clean, high-performance C# 13 syntax.",
          "zh": "现代且高性能的 C# 13 语法。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen teljesítményelőnyt hozott a C# 13 `params ReadOnlySpan<T>` újdonsága?",
        "en": "What performance benefit does C# 13 `params ReadOnlySpan<T>` introduce?",
        "zh": "C# 13 的 `params ReadOnlySpan<T>` 带来了什么性能优势？"
      },
      "opts": [
        {
          "hu": "A fordító a stacken tudja átadni a változó számú argumentumot, heap tömb-allokáció nélkül",
          "en": "The compiler can pass variadic arguments on the stack with zero heap array allocation",
          "zh": "编译器可在栈上传递变长参数，避免每次调用分配堆数组"
        },
        {
          "hu": "Automatikusan párhuzamosítja a ciklust",
          "en": "Auto-parallelizes the loop",
          "zh": "自动并行化循环"
        },
        {
          "hu": "JSON-ná alakítja a paramétereket",
          "en": "Serializes params to JSON",
          "zh": "将参数序列化为 JSON"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kevesebb GC nyomás nagy áteresztőképességű .NET 9 szerverekben.",
        "en": "Reduces GC pressure significantly in high-throughput .NET 9 services.",
        "zh": "大幅减轻高吞吐 .NET 9 服务的 GC 压力。"
      }
    }
  },
  {
    "id": "cs-06",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`Dictionary` és a `TryGetValue` minta",
      "en": "`Dictionary` & Safe `TryGetValue`",
      "zh": "`Dictionary` 与安全 `TryGetValue`"
    },
    "summary": {
      "hu": "Egyetlen hash-keresés kivétel nélkül — `TryGetValue` a `ContainsKey` + `[]` helyett.",
      "en": "Single hash lookup without exceptions—prefer `TryGetValue` over `ContainsKey` + indexer.",
      "zh": "单次哈希查找无异常——用 `TryGetValue` 替代双重查找。"
    },
    "agenticNote": {
      "hu": "A `TryGetValue` egyértelműen megkülönbözteti a hiányzó kulcsot (`false`) a létező `0` értéktől (`true, val=0`)!",
      "en": "`TryGetValue` cleanly distinguishes a missing key (`false`) from an existing `0` (`true, val=0`)!",
      "zh": "`TryGetValue` 一步精准区分缺失键与真实 `0` 值！"
    },
    "code": "var temps = new Dictionary<string, int> { [\"Hill\"] = 0, [\"Park\"] = -2 };\nConsole.WriteLine(temps.TryGetValue(\"Hill\", out int h) ? $\"Hill={h}C\" : \"OFFLINE\");\nConsole.WriteLine(temps.TryGetValue(\"Lake\", out int l) ? $\"Lake={l}C\" : \"Lake=OFFLINE\");",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "Hill",
            "v": "found=true, h=0"
          }
        ],
        "out": [
          "Hill=0C"
        ],
        "explain": {
          "hu": "Egyetlen O(1) hash-keresés egyszerre adja meg a létezést és az értéket.",
          "en": "One O(1) lookup checks existence and retrieves `0` together.",
          "zh": "单次 O(1) 查找同时返回是否存在与具体数值。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "Lake",
            "v": "found=false"
          }
        ],
        "out": [
          "Hill=0C",
          "Lake=OFFLINE"
        ],
        "explain": {
          "hu": "Hiányzó kulcsnál nem dob `KeyNotFoundException`-t.",
          "en": "Missing keys return `false` cleanly with zero exception overhead.",
          "zh": "键不存在时返回 `false`，零异常开销。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "perf",
            "v": "1 lookup vs 2"
          }
        ],
        "out": [
          "Hill=0C",
          "Lake=OFFLINE"
        ],
        "explain": {
          "hu": "A Roslyn elemző (`CA1854`) külön figyelmeztet is, ha `ContainsKey` + `[]`-t írsz!",
          "en": "Roslyn analyzer `CA1854` even flags redundant `ContainsKey` + indexer calls!",
          "zh": "Roslyn 分析器 `CA1854` 会自动提示将双重查找改为 `TryGetValue`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `dict.TryGetValue(k, out var v)` a `if (dict.ContainsKey(k)) v = dict[k];` mintánál?",
        "en": "Why is `dict.TryGetValue(k, out var v)` better than `if (dict.ContainsKey(k)) v = dict[k];`?",
        "zh": "为什么 `dict.TryGetValue(k, out var v)` 优于先 `ContainsKey` 再索引？"
      },
      "opts": [
        {
          "hu": "Egyetlen hash-keresést végez kettő helyett és szálbiztosabb `ConcurrentDictionary`-ben",
          "en": "Performs one hash lookup instead of two and avoids check-then-act races in `ConcurrentDictionary`",
          "zh": "仅需一次哈希查找，且在 `ConcurrentDictionary` 中避免先检后取竞态"
        },
        {
          "hu": "Törli a kulcsot olvasás után",
          "en": "Removes the key after reading",
          "zh": "读取后删除键"
        },
        {
          "hu": "Csak string értékekkel működik",
          "en": "Works only for string values",
          "zh": "仅支持字符串值"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Try*` minta a .NET teljes standard könyvtárának egyik legfontosabb konvenciója.",
        "en": "The `Try*` pattern is a core .NET idiom for fast, exception-free lookups and parsing.",
        "zh": "`Try*` 模式是整个 .NET 标准库高效无异常查询与解析的核心惯用法。"
      }
    }
  },
  {
    "id": "cs-07",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Erőforrás-kezelés: `using` deklaráció & `IDisposable`",
      "en": "`using` Declarations & `IDisposable` Cleanup",
      "zh": "`using` 声明与 `IDisposable` 确定性清理"
    },
    "summary": {
      "hu": "Determinisztikus lezárás fájlokhoz, HTTP válaszokhoz és DB kapcsolatokhoz.",
      "en": "Deterministic disposal for streams, HTTP responses, and database connections.",
      "zh": "确保流、HTTP 响应与数据库连接在离开作用域时立刻释放。"
    },
    "agenticNote": {
      "hu": "Használj `using var` és `await using var` deklarációt minden streamen és `CancellationTokenSource`-on!",
      "en": "Always write `using var` or `await using var` on streams and `CancellationTokenSource`!",
      "zh": "对所有流和 `CancellationTokenSource` 务必使用 `using var` 或 `await using var`！"
    },
    "code": "using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));\nConsole.WriteLine($\"Token armed, canceled={cts.IsCancellationRequested}\");\n// cts.Dispose() runs automatically at scope exit!",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "using var",
            "v": "scoped IDisposable"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `using var` felesleges behúzás (nesting) nélkül regisztrálja a `Dispose()` hívást.",
          "en": "`using var` schedules `Dispose()` at scope exit with zero extra nesting.",
          "zh": "`using var` 无需额外缩进即可在作用域结束时自动调用 `Dispose()`。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "timeout",
            "v": "5s deadline"
          }
        ],
        "out": [
          "Token armed, canceled=False"
        ],
        "explain": {
          "hu": "A `CancellationTokenSource` belső időzítője garantáltan felszabadul kilépéskor.",
          "en": "The underlying timer cleans up deterministically even if an exception occurs.",
          "zh": "即使发生异常，底层定时器也能确定性回收。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "leaks",
            "v": "0 handle leaks"
          }
        ],
        "out": [
          "Token armed, canceled=False"
        ],
        "explain": {
          "hu": "Tiszta, biztonságos .NET erőforrás-kezelés.",
          "en": "Clean, leak-free .NET resource management.",
          "zh": "干净无泄漏的 .NET 资源管理。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor fut le a `Dispose()` egy `using var x = ...;` deklarációnál C#-ban?",
        "en": "When does `Dispose()` run for a `using var x = ...;` declaration in C#?",
        "zh": "C# 中 `using var x = ...;` 何时调用 `Dispose()`？"
      },
      "opts": [
        {
          "hu": "A tartalmazó blokk/metódus végén, kivétel esetén is (fordító által generált `try/finally`-ban)",
          "en": "At the end of the enclosing scope, even on exceptions (compiler-emitted `try/finally`)",
          "zh": "离开所在作用域时自动执行，即使抛异常也会在 `try/finally` 中执行"
        },
        {
          "hu": "Csak a Garbage Collector következő körében",
          "en": "Only during the next GC cycle",
          "zh": "等到下次 GC 周期才执行"
        },
        {
          "hu": "Soha automatikusan",
          "en": "Never automatically",
          "zh": "从不自动执行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `using var` determinisztikus felszabadítást ad, nem vár a GC-re.",
        "en": "`using var` lowers to `try/finally`, giving deterministic cleanup independent of GC timing.",
        "zh": "`using var` 编译为 `try/finally`，提供独立于 GC 的确定性清理。"
      }
    }
  },
  {
    "id": "cs-08",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Interfészek, elsődleges konstruktorok és DI",
      "en": "Interfaces, Primary Constructors & DI",
      "zh": "接口、主构造函数与依赖注入"
    },
    "summary": {
      "hu": "C# 12/13 primary constructors és laza csatolás tesztelhető szolgáltatásokhoz.",
      "en": "C# 12/13 primary constructors and clean interface-based dependency injection.",
      "zh": "C# 12/13 主构造函数与面向接口的可测试依赖注入。"
    },
    "agenticNote": {
      "hu": "Az interfész-alapú DI a .NET egyik legnagyobb ereje: egyetlen `ITool`-lal az egész ágens offline unit-tesztelhető!",
      "en": "Interface-based DI is a .NET superpower: mocking `ITool` makes full agent workflows offline-testable!",
      "zh": "接口依赖注入是 .NET 的核心优势：轻松 mock `ITool` 即可离线单元测试完整智能体！"
    },
    "code": "public interface ITool { string Run(string arg); }\npublic sealed class EchoTool : ITool { public string Run(string arg) => $\"echo:{arg}\"; }\npublic sealed class Runner(ITool tool) { public string Exec(string s) => tool.Run(s); }\n\nConsole.WriteLine(new Runner(new EchoTool()).Exec(\"ok\"));",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "primary ctor",
            "v": "Runner(ITool tool)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az elsődleges konstruktor 1 sorban fogadja az injektált függőséget.",
          "en": "Primary constructors inject dependencies concisely in one header line.",
          "zh": "主构造函数一行完成依赖注入声明。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "out",
            "v": "echo:ok"
          }
        ],
        "out": [
          "echo:ok"
        ],
        "explain": {
          "hu": "Élesben az ASP.NET `builder.Services.AddSingleton<ITool, EchoTool>()` köti össze.",
          "en": "In production, `builder.Services.AddSingleton<ITool, EchoTool>()` wires it up.",
          "zh": "生产环境通过 `builder.Services.AddSingleton<ITool, EchoTool>()` 自动装配。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "sealed",
            "v": "JIT devirtualization"
          }
        ],
        "out": [
          "echo:ok"
        ],
        "explain": {
          "hu": "A `sealed` kulcsszó segíti a .NET 9 JIT fordítót a metódusok devirtualizálásában és gyorsításában!",
          "en": "Marking concrete classes `sealed` lets the .NET 9 JIT devirtualize and inline calls!",
          "zh": "为具体类添加 `sealed` 可助 .NET 9 JIT 去虚化并内联加速！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen teljesítmény- és tervezési előnye van a `sealed` kulcsszónak C#/.NET 9 osztályokon?",
        "en": "What performance and design benefit does `sealed` provide on concrete C# classes in .NET 9?",
        "zh": "在 .NET 9 中为具体类加上 `sealed` 有什么性能与设计好处？"
      },
      "opts": [
        {
          "hu": "Megakadályozza a nem kívánt öröklődést és lehetővé teszi a .NET JIT devirtualizációs optimalizációját",
          "en": "Prevents unintended inheritance and enables .NET JIT devirtualization and inlining",
          "zh": "防止意外继承，并解锁 .NET JIT 去虚化与内联优化"
        },
        {
          "hu": "Titkosítja a DLL-t",
          "en": "Encrypts the DLL",
          "zh": "加密 DLL 文件"
        },
        {
          "hu": "Kikapcsolja a DI-t",
          "en": "Disables DI",
          "zh": "禁用依赖注入"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Microsoft .NET csapata maga is `sealed`-del jelöl minden nem örökítésre szánt osztályt.",
        "en": "The .NET runtime team marks concrete internal/leaf classes `sealed` by default for JIT speed.",
        "zh": ".NET 运行时团队默认给所有非基类添加 `sealed` 以获得更高 JIT 性能。"
      }
    }
  },
  {
    "id": "cs-09",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Kivételkezelés és `Result<T>` minta",
      "en": "Exceptions vs Typed `Result<T>` Pattern",
      "zh": "异常处理与类型化 `Result<T>` 模式"
    },
    "summary": {
      "hu": "Kivételek a váratlan hibákra, típusos `Result<T>` a várt üzleti és ágens-hibákra.",
      "en": "Reserve exceptions for exceptional faults; return typed `Result<T>` for expected tool errors.",
      "zh": "意外故障用异常，可预期的业务与工具失败返回强类型 `Result<T>`。"
    },
    "agenticNote": {
      "hu": "A `ToolResult<T>` elkerüli a drága kivétel-eldobásokat, amikor egy LLM rossz paramétert küld!",
      "en": "Returning `ToolResult<T>` avoids expensive exception throws when an LLM sends malformed args!",
      "zh": "当模型传错参数时返回 `ToolResult<T>`，避免昂贵的异常栈展开！"
    },
    "code": "public sealed record Result<T>(bool Ok, T? Value, string? Error)\n{\n    public static Result<T> Success(T v) => new(true, v, null);\n    public static Result<T> Fail(string e) => new(false, default, e);\n}\n\nvar r = Result<int>.Success(200);\nConsole.WriteLine(r.Ok ? $\"OK:{r.Value}\" : $\"ERR:{r.Error}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "generic record",
            "v": "Result<T>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A statikus gyári metódusok (`Success`/`Fail`) olvashatóvá és egyértelművé teszik a használatot.",
          "en": "Static factory methods (`Success`/`Fail`) make call sites self-documenting.",
          "zh": "静态工厂方法让调用方代码语义清晰。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "r",
            "v": "Ok=true, Value=200"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nincs kivétel-költség és nincs elnyelt hiba.",
          "en": "Zero exception overhead and explicit caller handling.",
          "zh": "零异常开销且迫使调用方显式处理。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "out",
            "v": "OK:200"
          }
        ],
        "out": [
          "OK:200"
        ],
        "explain": {
          "hu": "Tiszta, komponálható hibakezelés ágens-eszközökhöz.",
          "en": "Clean, composable error handling for agent tools.",
          "zh": "简洁可组合的智能体工具错误处理。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor érdemes típusos `Result<T>`-t visszaadni kivétel dobása helyett C#-ban?",
        "en": "When should you return a typed `Result<T>` instead of throwing an exception in C#?",
        "zh": "在 C# 中何时应返回 `Result<T>` 而非抛出异常？"
      },
      "opts": [
        {
          "hu": "Gyakori, várható validációs vagy külső eszköz-hibáknál (pl. rossz LLM bemenet)",
          "en": "For expected, frequent validation or tool-argument failures (e.g., bad LLM inputs)",
          "zh": "高频、可预期的校验失败或外部工具参数错误"
        },
        {
          "hu": "Memóriahiány (`OutOfMemoryException`) esetén",
          "en": "On `OutOfMemoryException`",
          "zh": "发生内存溢出时"
        },
        {
          "hu": "Soha",
          "en": "Never",
          "zh": "从不"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az eredmény-típus gyorsabb és expliciten jelzi a sikertelen kimenetet a hívónak.",
        "en": "Result types avoid stack-trace overhead and make expected failure paths explicit.",
        "zh": "结果类型省去堆栈开销，并让失败分支在类型签名中显式可见。"
      }
    }
  },
  {
    "id": "cs-10",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Fájlútvonalak (`Path.GetFullPath`) & Sandbox védelem",
      "en": "Safe Filesystem Paths (`Path.GetFullPath`)",
      "zh": "安全文件路径 (`Path.GetFullPath`) 与沙箱边界"
    },
    "summary": {
      "hu": "Platformfüggetlen útvonal-normalizálás és `..` kiszökés elleni védelem.",
      "en": "Cross-platform path canonicalization defending against `..` directory traversal.",
      "zh": "跨平台路径规范化，严防 `..` 目录穿越攻击。"
    },
    "agenticNote": {
      "hu": "Minden .NET MCP fájlolvasóban tegyél záró `Path.DirectorySeparatorChar`-t a gyökér végére az összehasonlítás előtt!",
      "en": "Append `Path.DirectorySeparatorChar` to the canonical root before `StartsWith` to block sibling-dir bypasses!",
      "zh": "比对 `StartsWith` 前务必给规范根目录补齐 `Path.DirectorySeparatorChar`，阻断同级目录绕过！"
    },
    "code": "string root = Path.GetFullPath(\"/workspace\").TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;\nstring target = Path.GetFullPath(Path.Combine(root, \"Program.cs\"));\nbool safe = target.StartsWith(root, StringComparison.Ordinal);\nConsole.WriteLine($\"safe={safe} file={Path.GetFileName(target)}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "root",
            "v": "/workspace/ (trailing sep)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A záró elválasztó megakadályozza, hogy `/workspace2/secret` átcsússzon az ellenőrzésen!",
          "en": "The trailing separator guarantees `/workspace2/secret` can never match `/workspace/`!",
          "zh": "末尾分隔符彻底杜绝 `/workspace2/secret` 绕过前缀校验！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "comparison",
            "v": "StringComparison.Ordinal"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Windows-on `OrdinalIgnoreCase`, Linux/macOS-en `Ordinal` ajánlott.",
          "en": "Use `Ordinal` on Linux/macOS (or `OperatingSystem.IsWindows()` aware comparison).",
          "zh": "在 Linux/macOS 使用 `Ordinal`，在 Windows 兼容大小写不敏感比对。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "safe",
            "v": "True"
          }
        ],
        "out": [
          "safe=True file=Program.cs"
        ],
        "explain": {
          "hu": "Biztonságos, hordozható fájlkezelés.",
          "en": "Safe, portable path validation.",
          "zh": "安全且跨平台的路径校验。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fűzünk `Path.DirectorySeparatorChar`-t a `root` végére a `target.StartsWith(root)` előtt?",
        "en": "Why append `Path.DirectorySeparatorChar` to `root` before checking `target.StartsWith(root)`?",
        "zh": "为什么在 `target.StartsWith(root)` 前要给 `root` 末尾追加目录分隔符？"
      },
      "opts": [
        {
          "hu": "Megakadályozza, hogy egy `/workspace-secrets/key` testvérkönyvtár átmenjen a `/workspace` ellenőrzésen",
          "en": "Prevents sibling directories like `/workspace-secrets/key` from bypassing a `/workspace` check",
          "zh": "防止 `/workspace-secrets/key` 这类同级目录绕过 `/workspace` 前缀检查"
        },
        {
          "hu": "Különben nem fordul le C# 13-ban",
          "en": "Required to compile in C# 13",
          "zh": "C# 13 强制编译要求"
        },
        {
          "hu": "Gyorsítja a lemezt",
          "en": "Speeds up disk I/O",
          "zh": "加速磁盘读写"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez egy klasszikus OWASP path-traversal védelem minden .NET web és MCP alkalmazásban.",
        "en": "A classic OWASP path-traversal defense across every .NET web and MCP service.",
        "zh": "这是所有 .NET Web 与 MCP 服务防范路径穿越的经典 OWASP 实践。"
      }
    }
  },
  {
    "id": "cs-11",
    "num": 11,
    "track": "linq",
    "tier": "free",
    "title": {
      "hu": "LINQ alapok: `Where`, `Select` és lusta kiértékelés",
      "en": "LINQ Core: `Where`, `Select` & Deferred Execution",
      "zh": "LINQ 核心：`Where`、`Select` 与延迟求值"
    },
    "summary": {
      "hu": "Deklaratív adatcsővezetékek lusta `IEnumerable<T>` kiértékeléssel.",
      "en": "Declarative query pipelines powered by deferred `IEnumerable<T>` evaluation.",
      "zh": "借助延迟求值 `IEnumerable<T>` 编写优雅的声明式数据管道。"
    },
    "agenticNote": {
      "hu": "Ha többször bejárod ugyanazt a LINQ lekérdezést, materializáld egyszer `.ToList()`-tel, nehogy kétszer fusson a szűrés/DB-hívás!",
      "en": "Materialize with `.ToList()` once if enumerating multiple times so you don't re-run expensive queries!",
      "zh": "多次遍历同一 LINQ 查询前先 `.ToList()` 物化一次，避免重复执行昂贵计算！"
    },
    "code": "int?[] readings = [14, null, -3, 0, 21];\nvar freezing = readings.Where(t => t is <= 0).Select(t => t!.Value);\nConsole.WriteLine(string.Join(\", \", freezing));",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "pattern",
            "v": "t is <= 0 (excludes null, keeps 0!)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `t is <= 0` mintaillesztés kizárja a `null`-t, miközben pontosan megtartja a `0°C`-ot és a negatívakat!",
          "en": "`t is <= 0` excludes `null` while keeping both `0°C` and negatives!",
          "zh": "`t is <= 0` 排除 `null` 同时完整保留 `0°C` 与负温度！"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "deferred",
            "v": "runs on string.Join"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Where` és `Select` lusta iterátorok — csak a `string.Join` indítja el a feldolgozást.",
          "en": "`Where` and `Select` execute lazily only when `string.Join` iterates.",
          "zh": "`Where` 与 `Select` 惰性求值，直到 `string.Join` 遍历时才执行。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "result",
            "v": "-3, 0"
          }
        ],
        "out": [
          "-3, 0"
        ],
        "explain": {
          "hu": "Tiszta, egyetlen soros, olvasható C# adatfeldolgozás.",
          "en": "Concise, readable one-line C# data pipeline.",
          "zh": "简洁优雅的一行 C# 数据处理流水线。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a LINQ lusta (deferred) kiértékelése?",
        "en": "What does deferred execution mean in LINQ?",
        "zh": "LINQ 中的延迟执行（deferred execution）指什么？"
      },
      "opts": [
        {
          "hu": "A `Where`/`Select` csak akkor fut le, amikor valóban bejárod (`foreach`, `.ToList()`, `.Count()`)",
          "en": "`Where`/`Select` only execute when enumerated (`foreach`, `.ToList()`, `.Max()`)",
          "zh": "`Where`/`Select` 直到真正迭代或调用 `.ToList()`/`.Count()` 时才执行"
        },
        {
          "hu": "Mindig háttérszálon fut",
          "en": "Always runs on a background thread",
          "zh": "总是在后台线程运行"
        },
        {
          "hu": "Soha nem fut le",
          "en": "Never executes",
          "zh": "永不执行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A lusta kiértékelés lehetővé teszi nagy adatfolyamok O(1) memóriájú feldolgozását.",
        "en": "Deferred execution lets pipelines stream huge datasets without allocating intermediate lists.",
        "zh": "延迟求值使管道无需分配中间列表即可流式处理海量数据。"
      }
    }
  },
  {
    "id": "cs-12",
    "num": 12,
    "track": "linq",
    "tier": "free",
    "title": {
      "hu": ".NET 9 LINQ újdonságok: `CountBy`, `AggregateBy` és `Index`",
      "en": ".NET 9 LINQ: `CountBy`, `AggregateBy` & `Index`",
      "zh": ".NET 9 新 LINQ：`CountBy`、`AggregateBy` 与 `Index`"
    },
    "summary": {
      "hu": "Csoportosított számlálás és sorszámozás köztes `GroupBy` allokáció nélkül!",
      "en": "Keyed counts and indexed iteration without intermediate `GroupBy` overhead!",
      "zh": "零中间 `GroupBy` 开销的分组计数与带索引遍历！"
    },
    "agenticNote": {
      "hu": "A .NET 9 `CountBy` 1 sorban összegzi az ágens eszköz-hívásainak statisztikáit minimális memóriával.",
      "en": ".NET 9 `CountBy` summarizes agent tool-call frequencies in 1 allocation-light line.",
      "zh": ".NET 9 的 `CountBy` 一行低分配代码即可统计智能体工具调用频次。"
    },
    "code": "string[] outcomes = [\"ok\", \"ok\", \"retry\", \"ok\"];\nforeach (var (status, count) in outcomes.CountBy(x => x))\n    Console.WriteLine($\"{status}: {count}\");",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": ".NET 9",
            "v": "Enumerable.CountBy"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `CountBy` nem hoz létre `IGrouping` listákat — közvetlenül kulcs-darabszám párokat ad.",
          "en": "`CountBy` tallies frequencies directly without allocating `IGrouping` buckets.",
          "zh": "`CountBy` 直接产出键与计数，省去 `IGrouping` 分组桶分配。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "ok",
            "v": "3"
          },
          {
            "k": "retry",
            "v": "1"
          }
        ],
        "out": [
          "ok: 3",
          "retry: 1"
        ],
        "explain": {
          "hu": "Tiszta tuple-kicsomagolás `(status, count)` formában.",
          "en": "Clean tuple deconstruction via `(status, count)`.",
          "zh": "简洁的 `(status, count)` 元组解构。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "Index()",
            "v": "also new in .NET 9"
          }
        ],
        "out": [
          "ok: 3",
          "retry: 1"
        ],
        "explain": {
          "hu": "A `.Index()` pedig `(int idx, T item)` párokat ad `foreach`-hez — pont mint Python `enumerate`!",
          "en": "`.Index()` also ships in .NET 9, giving `(int idx, T item)` just like Python's `enumerate`!",
          "zh": "同为 .NET 9 新增的 `.Index()` 类似 Python `enumerate`，优雅输出索引与元素！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyorsabb a .NET 9 `CountBy` a régi `.GroupBy(x => x).Select(g => (g.Key, g.Count()))`-nál?",
        "en": "Why is .NET 9 `CountBy` faster than `.GroupBy(x => x).Select(g => (g.Key, g.Count()))`?",
        "zh": "为什么 .NET 9 的 `CountBy` 比传统 `GroupBy(...).Select(...)` 更快？"
      },
      "opts": [
        {
          "hu": "Elkerüli a köztes `IGrouping` gyűjtemények allokálását és közvetlenül számlál",
          "en": "Avoids allocating intermediate `IGrouping` collections and tallies counts directly",
          "zh": "省去中间 `IGrouping` 集合分配，直接原地累加计数"
        },
        {
          "hu": "GPU-n fut",
          "en": "Runs on GPU",
          "zh": "在 GPU 上运行"
        },
        {
          "hu": "Csak 10 elemig működik",
          "en": "Works only up to 10 items",
          "zh": "最多支持 10 个元素"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kevesebb heap-foglalás és tisztább kód telemetria-összesítéseknél.",
        "en": "Lower heap allocation and cleaner syntax for telemetry aggregation.",
        "zh": "更低堆分配与更简洁的遥测聚合语法。"
      }
    }
  },
  {
    "id": "cs-13",
    "num": 13,
    "track": "linq",
    "tier": "free",
    "title": {
      "hu": "`MaxBy`, `OrderByDescending` és determinisztikus rendezés",
      "en": "`MaxBy`, `OrderByDescending` & Tie-Breaking",
      "zh": "`MaxBy`、`OrderByDescending` 与确定性排序"
    },
    "summary": {
      "hu": "Győztes elem kiválasztása kulcs alapján és `ThenBy` döntetlen-feloldás.",
      "en": "Select top elements by key and break ties deterministically with `ThenBy`.",
      "zh": "按键筛选极值并用 `ThenBy` 确定性处理平局。"
    },
    "agenticNote": {
      "hu": "A `OrderByDescending(...).ThenBy(s => s.Name, StringComparer.Ordinal)` garantálja a reprodukálható sorrendet.",
      "en": "`OrderByDescending(...).ThenBy(s => s.Name, StringComparer.Ordinal)` keeps agent outputs reproducible.",
      "zh": "使用 `OrderByDescending` 加 `ThenBy(..., Ordinal)` 保证排序输出 100% 可复现。"
    },
    "code": "public sealed record Active(string Name, int Temp);\nActive[] list = [new(\"Park\", 18), new(\"Hill\", 18), new(\"Lake\", 12)];\nvar best = list.OrderByDescending(s => s.Temp).ThenBy(s => s.Name, StringComparer.Ordinal).First();\nConsole.WriteLine($\"Winner: {best.Name} ({best.Temp}C)\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "tie",
            "v": "Park=18, Hill=18"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `ThenBy` ábécérendben dönt a két 18°C-os állomás között.",
          "en": "`ThenBy` breaks the 18°C tie alphabetically using `StringComparer.Ordinal`.",
          "zh": "`ThenBy` 使用 `StringComparer.Ordinal` 按字母序打破 18°C 平局。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "best",
            "v": "Hill (18C)"
          }
        ],
        "out": [
          "Winner: Hill (18C)"
        ],
        "explain": {
          "hu": "Üres gyűjtemény esetén `.FirstOrDefault()`-ot használj `.First()` helyett!",
          "en": "On possibly empty collections, always use `.FirstOrDefault()` instead of `.First()`!",
          "zh": "集合可能为空时务必使用 `.FirstOrDefault()` 替代 `.First()`！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "locale_safe",
            "v": "Ordinal comparer"
          }
        ],
        "out": [
          "Winner: Hill (18C)"
        ],
        "explain": {
          "hu": "Az `Ordinal` összehasonlító független a gép nyelvi beállításától.",
          "en": "`Ordinal` guarantees identical results across all OS locales.",
          "zh": "`Ordinal` 确保在任何操作系统区域设置下结果完全一致。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha `.First()`-öt hívsz egy üres LINQ sorozaton?",
        "en": "What happens when you call `.First()` on an empty LINQ sequence?",
        "zh": "对空 LINQ 序列调用 `.First()` 会发生什么？"
      },
      "opts": [
        {
          "hu": "`InvalidOperationException` kivételt dob — ezért használj `.FirstOrDefault()`-ot!",
          "en": "Throws `InvalidOperationException`—use `.FirstOrDefault()` when empty is valid!",
          "zh": "抛出 `InvalidOperationException`——可能为空时应改用 `.FirstOrDefault()`！"
        },
        {
          "hu": "Visszaadja `0`-t",
          "en": "Returns `0`",
          "zh": "返回 `0`"
        },
        {
          "hu": "Visszaadja `null`-t",
          "en": "Returns `null`",
          "zh": "返回 `null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Teljes szenzor-kimaradásnál a `.FirstOrDefault()` tisztán `null`-t ad vissza kivétel nélkül.",
        "en": "During a total sensor outage, `.FirstOrDefault()` returns `null` cleanly without throwing.",
        "zh": "全传感器离线时，`.FirstOrDefault()` 安全返回 `null` 而不抛异常。"
      }
    }
  },
  {
    "id": "cs-14",
    "num": 14,
    "track": "linq",
    "tier": "free",
    "title": {
      "hu": "`System.Text.Json` és Source Generators (Zero Reflection)",
      "en": "`System.Text.Json` & AOT Source Generators",
      "zh": "`System.Text.Json` 与零反射源码生成器"
    },
    "summary": {
      "hu": "Villámgyors JSON szerializáció és szigorú `JsonUnmappedMemberHandling.Disallow`.",
      "en": "Fast source-generated JSON with strict `JsonUnmappedMemberHandling.Disallow`.",
      "zh": "编译期源码生成的高速 JSON 序列化与严格未知字段拦截。"
    },
    "agenticNote": {
      "hu": "A `JsonUnmappedMemberHandling.Disallow` elutasítja az LLM által hallucinált extra JSON mezőket MCP eszközökben!",
      "en": "`JsonUnmappedMemberHandling.Disallow` rejects hallucinated extra LLM JSON keys in .NET MCP tools!",
      "zh": "`JsonUnmappedMemberHandling.Disallow` 立即拦截大模型传给 .NET MCP 工具的幻觉字段！"
    },
    "code": "using System.Text.Json;\nusing System.Text.Json.Serialization;\n\npublic sealed record Query(string City);\nvar opts = new JsonSerializerOptions { PropertyNameCaseInsensitive = true, UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow };\nvar q = JsonSerializer.Deserialize<Query>(\"\"\"{\"city\":\"Budapest\"}\"\"\", opts);\nConsole.WriteLine($\"Parsed: {q?.City}\");",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "strict",
            "v": "UnmappedMemberHandling.Disallow"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a JSON-ban egy extra `\"foo\": 1` mező szerepelne, a deszerializáló azonnal `JsonException`-t dobna.",
          "en": "Any undeclared key like `\"foo\": 1` throws `JsonException` immediately.",
          "zh": "出现任何未声明字段都会立刻抛出 `JsonException` 拒绝。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "raw string",
            "v": "\"\"\"{...}\"\"\" (C# 11+)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `\"\"\"...\"\"\"` raw string literál escape-mentes JSON tesztadatot ad.",
          "en": "Raw string literals `\"\"\"...\"\"\"` eliminate escaped quotes in JSON fixtures.",
          "zh": "原始字符串字面量省去所有引号转义。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "City",
            "v": "\"Budapest\""
          }
        ],
        "out": [
          "Parsed: Budapest"
        ],
        "explain": {
          "hu": "Élesben `[JsonSerializable(typeof(Query))]` generálja le a reflexiómentes kódot.",
          "en": "In production, `[JsonSerializable]` generates zero-reflection AOT serializers.",
          "zh": "生产中用 `[JsonSerializable]` 编译期生成零反射序列化代码。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ér el a `JsonUnmappedMemberHandling.Disallow` opció .NET 8/9-ben?",
        "en": "What does `JsonUnmappedMemberHandling.Disallow` enforce in .NET 8/9?",
        "zh": ".NET 8/9 中 `JsonUnmappedMemberHandling.Disallow` 的作用是什么？"
      },
      "opts": [
        {
          "hu": "Visszautasítja a cél típusban nem szereplő ismeretlen JSON mezőket",
          "en": "Rejects unknown JSON properties not present on the target C# type",
          "zh": "拒绝目标 C# 类型中未声明的未知 JSON 字段"
        },
        {
          "hu": "Törli a `null` értékeket",
          "en": "Strips `null` values",
          "zh": "移除 `null` 值"
        },
        {
          "hu": "XML-re vált",
          "en": "Switches to XML",
          "zh": "切换为 XML"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tökéletes szerződés-védelem LLM tool-hívásokhoz és REST végpontokhoz.",
        "en": "Ideal schema enforcement for LLM tool payloads and REST APIs.",
        "zh": "大模型工具入参与 REST 契约强校验的理想配置。"
      }
    }
  },
  {
    "id": "cs-15",
    "num": 15,
    "track": "linq",
    "tier": "free",
    "title": {
      "hu": "Unit tesztelés `xUnit`-tel (`[Fact]` és `[Theory]`)",
      "en": "Unit Testing with xUnit (`[Fact]` & `[Theory]`)",
      "zh": "使用 xUnit (`[Fact]` 与 `[Theory]`) 编写测试"
    },
    "summary": {
      "hu": "Paraméterezett `[Theory]` + `[InlineData]` tesztek és villámgyors `dotnet test`.",
      "en": "Data-driven `[Theory]` + `[InlineData]` tests executed via `dotnet test`.",
      "zh": "数据驱动的 `[Theory]` 测试与极速 `dotnet test` 回归。"
    },
    "agenticNote": {
      "hu": "A `dotnet test --nologo --verbosity minimal` az önjavító C# ágensek elsődleges verifikációs parancsa.",
      "en": "`dotnet test --nologo --verbosity minimal` is the primary verification oracle for self-healing C# agents.",
      "zh": "`dotnet test --nologo --verbosity minimal` 是 C# 自愈智能体的核心验证命令。"
    },
    "code": "// xUnit example pattern:\nstatic int? Warmest(int?[] vals) => vals.Where(v => v is not null).DefaultIfEmpty(null).Max();\n\nbool pass1 = Warmest([0, -4, null]) == 0;\nbool pass2 = Warmest([null, null]) is null;\nConsole.WriteLine($\"xUnit cases passed: {pass1 && pass2}\");",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "Warmest",
            "v": "filters null, keeps 0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `DefaultIfEmpty(null).Max()` teljes kimaradásnál `null`-t ad vissza kivétel nélkül!",
          "en": "`DefaultIfEmpty(null).Max()` returns `null` cleanly on total outage without throwing!",
          "zh": "`DefaultIfEmpty(null).Max()` 在全部离线时安全返回 `null` 而不抛异常！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "case 1",
            "v": "[0, -4, null] -> 0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `0°C` pontosan legyőzi a `-4°C`-ot és a `null`-t.",
          "en": "`0°C` accurately beats `-4°C` while ignoring `null`.",
          "zh": "`0°C` 准确胜过 `-4°C` 且忽略 `null`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "result",
            "v": "True"
          }
        ],
        "out": [
          "xUnit cases passed: True"
        ],
        "explain": {
          "hu": "Mindkét peremeset zöld `dotnet test` alatt!",
          "en": "Both edge cases pass cleanly under `dotnet test`!",
          "zh": "两个边界用例在 `dotnet test` 下全部通过！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség az xUnit `[Fact]` és `[Theory]` attribútumai között?",
        "en": "What is the difference between `[Fact]` and `[Theory]` in xUnit?",
        "zh": "xUnit 中 `[Fact]` 与 `[Theory]` 有何区别？"
      },
      "opts": [
        {
          "hu": "A `[Fact]` egyetlen fix teszt, míg a `[Theory]` több paraméterezett adatsorral (`[InlineData]`) fut le",
          "en": "`[Fact]` runs one fixed test; `[Theory]` runs the same test across multiple `[InlineData]` cases",
          "zh": "`[Fact]` 运行单个固定用例，`[Theory]` 配合 `[InlineData]` 运行多组参数化数据"
        },
        {
          "hu": "A `[Theory]` csak aszinkron kódra való",
          "en": "`[Theory]` is async-only",
          "zh": "`[Theory]` 仅用于异步"
        },
        {
          "hu": "A `[Fact]` kihagyja az assert-eket",
          "en": "`[Fact]` skips assertions",
          "zh": "`[Fact]` 跳过断言"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `[Theory]` minimalizálja a teszt-ismétlést fagyhullám/döntetlen/kimaradás eseteknél.",
        "en": "`[Theory]` eliminates duplicate test methods across edge-case matrices.",
        "zh": "`[Theory]` 消除重复测试方法，一行覆盖多组边界矩阵。"
      }
    }
  },
  {
    "id": "cs-16",
    "num": 16,
    "track": "linq",
    "tier": "free",
    "title": {
      "hu": "Generikusok és `INumber<T>` statikus matematikai interfészek",
      "en": "Generics & Generic Math (`INumber<T>`)",
      "zh": "泛型与静态数学接口 (`INumber<T>`)"
    },
    "summary": {
      "hu": "Egyetlen generikus függvény `int`, `float`, `double` és `decimal` számokra.",
      "en": "Write one generic algorithm working across `int`, `float`, `double`, and `decimal`.",
      "zh": "一套泛型算法通吃 `int`、`float`、`double` 与 `decimal`。"
    },
    "agenticNote": {
      "hu": "A `.NET` generic math (`INumber<T>`) nulla boxinggal fut — szupergyors numerikus és RAG segédfüggvényekhez.",
      "en": ".NET generic math (`INumber<T>`) runs with zero boxing—ideal for numeric and RAG utilities.",
      "zh": ".NET 泛型数学接口零装箱运行，非常适合数值与向量辅助计算。"
    },
    "code": "using System.Numerics;\n\nstatic T Clamp<T>(T v, T lo, T hi) where T : INumber<T>\n    => v < lo ? lo : (v > hi ? hi : v);\n\nConsole.WriteLine($\"int={Clamp(-25, -20, 40)} double={Clamp(1.5, 0.0, 1.0)}\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "constraint",
            "v": "where T : INumber<T>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `INumber<T>` engedélyezi a `<`, `>`, `+`, `*` operátorokat bármely numerikus típuson.",
          "en": "`INumber<T>` unlocks `<`, `>`, `+`, `*` operators generically across all numeric types.",
          "zh": "`INumber<T>` 在泛型中直接启用 `<`、`>`、`+`、`*` 运算符。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "JIT",
            "v": "specialized per value type (0 boxing)"
          }
        ],
        "out": [
          "int=-20 double=1"
        ],
        "explain": {
          "hu": "A .NET JIT külön natív gépi kódot generál `int`-hez és `double`-höz.",
          "en": "The .NET JIT specializes machine code per value type with zero boxing.",
          "zh": ".NET JIT 为每种值类型生成专用原生代码，零装箱开销。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "reuse",
            "v": "1 function for all numbers"
          }
        ],
        "out": [
          "int=-20 double=1"
        ],
        "explain": {
          "hu": "Kevesebb duplikált numerikus kód a projektben.",
          "en": "Eliminates duplicated `int`/`float`/`decimal` overloads.",
          "zh": "彻底告别重复的 `int`/`float`/`decimal` 重载。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik .NET interfész teszi lehetővé aritmetikai operátorok (`+`, `*`, `<`) használatát generikus `T` típuson?",
        "en": "Which .NET interface enables arithmetic operators (`+`, `*`, `<`) on a generic type `T`?",
        "zh": "哪个 .NET 接口允许对泛型 `T` 直接使用算术运算符（`+`、`*`、`<`）？"
      },
      "opts": [
        {
          "hu": "`System.Numerics.INumber<T>`",
          "en": "`System.Numerics.INumber<T>`",
          "zh": "`System.Numerics.INumber<T>`"
        },
        {
          "hu": "`IEnumerable<T>`",
          "en": "`IEnumerable<T>`",
          "zh": "`IEnumerable<T>`"
        },
        {
          "hu": "`IDisposable`",
          "en": "`IDisposable`",
          "zh": "`IDisposable`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A C# 11+ static abstract interface members tette lehetővé a generikus matematikát.",
        "en": "Static abstract interface members enabled zero-overhead generic math in modern .NET.",
        "zh": "静态抽象接口成员为现代 .NET 解锁了零开销泛型数学。"
      }
    }
  },
  {
    "id": "cs-17",
    "num": 17,
    "track": "linq",
    "tier": "free",
    "title": {
      "hu": "`DateTimeOffset`, `TimeProvider` és tesztelhető idő",
      "en": "`DateTimeOffset` & Testable `TimeProvider`",
      "zh": "`DateTimeOffset` 与可测试的 `TimeProvider`"
    },
    "summary": {
      "hu": "Kerüld a statikus `DateTime.Now`-t — használj `DateTimeOffset.UtcNow` és `TimeProvider`-t!",
      "en": "Avoid static `DateTime.Now`—inject `TimeProvider` and store UTC `DateTimeOffset`.",
      "zh": "告别硬编码 `DateTime.Now`，注入 `TimeProvider` 并统一使用 UTC `DateTimeOffset`。"
    },
    "agenticNote": {
      "hu": "A .NET 8/9 `TimeProvider` + `FakeTimeProvider` lehetővé teszi, hogy az ágens 1 ms alatt teszteljen 30 perces timeoutokat!",
      "en": ".NET's `TimeProvider` + `FakeTimeProvider` lets tests simulate 30-minute timeouts in 1 millisecond!",
      "zh": "借助 .NET `TimeProvider` 与 `FakeTimeProvider`，测试可在 1 毫秒内模拟 30 分钟超时！"
    },
    "code": "TimeProvider clock = TimeProvider.System;\nDateTimeOffset now = clock.GetUtcNow();\nlong t0 = clock.GetTimestamp();\nTimeSpan elapsed = clock.GetElapsedTime(t0);\nConsole.WriteLine($\"UTC={now:O} elapsed={elapsed.TotalMicroseconds:F1}us\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "TimeProvider",
            "v": "DI-injectable clock"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `TimeProvider` egységesíti az UTC órát és a monoton stopperórát egyetlen tesztelhető absztrakcióban.",
          "en": "`TimeProvider` unifies UTC wall clock and monotonic stopwatch behind one mockable API.",
          "zh": "`TimeProvider` 将 UTC 挂钟与单调计时器统一在可注入的抽象背后。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "monotonic",
            "v": "clock.GetElapsedTime(t0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `GetElapsedTime` monoton időbélyeggel mér — NTP-biztos!",
          "en": "`GetElapsedTime` uses monotonic ticks—immune to wall-clock jumps!",
          "zh": "`GetElapsedTime` 基于单调时钟，免疫系统校时跳变！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "ISO-8601",
            "v": "UTC (+00:00)"
          }
        ],
        "out": [
          "UTC=2026-12-19T17:35:00.0000000+00:00 elapsed=0.4us"
        ],
        "explain": {
          "hu": "Determinisztikus, tesztelhető időkezelés produkcióban.",
          "en": "Deterministic, fully testable time handling.",
          "zh": "生产级确定性且完全可单测的时间管理。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `TimeProvider`-t injektálni a statikus `DateTime.UtcNow` hívása helyett .NET 9-ben?",
        "en": "Why inject `TimeProvider` instead of calling static `DateTime.UtcNow` directly in .NET 9?",
        "zh": "为什么在 .NET 9 中推荐注入 `TimeProvider` 而不是直接调用静态 `DateTime.UtcNow`？"
      },
      "opts": [
        {
          "hu": "Unit tesztekben `FakeTimeProvider`-rel azonnal előreugorhatsz az időben `Thread.Sleep` nélkül",
          "en": "Unit tests can swap `FakeTimeProvider` to advance time instantly without slow `Task.Delay` waits",
          "zh": "单元测试可替换为 `FakeTimeProvider` 瞬间快进时间，无需漫长等待"
        },
        {
          "hu": "A `DateTime` megszűnt .NET 9-ben",
          "en": "`DateTime` was deleted in .NET 9",
          "zh": ".NET 9 删除了 `DateTime`"
        },
        {
          "hu": "Csak adatbázisokhoz kell",
          "en": "Only for databases",
          "zh": "仅用于数据库"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nincs többé lassú vagy flakey időfüggő unit teszt!",
        "en": "Eliminates flaky, slow time-dependent unit tests completely!",
        "zh": "彻底告别缓慢且偶发失败的时间相关单元测试！"
      }
    }
  },
  {
    "id": "cs-18",
    "num": 18,
    "track": "linq",
    "tier": "free",
    "title": {
      "hu": "Strukturált naplózás (`ILogger` + `[LoggerMessage]`)",
      "en": "High-Speed Structured Logging (`ILogger`)",
      "zh": "高性能结构化日志（`ILogger` 与源码生成）"
    },
    "summary": {
      "hu": "Üzenetsablonok (`{Tool}`) szöveginterpoláció helyett, és `Console.Error` MCP szervereknél.",
      "en": "Message templates (`{Tool}`) instead of interpolated strings, routed to `stderr` for MCP.",
      "zh": "使用结构化模板（`{Tool}`）取代字符串拼接，MCP 服务统一输出至 `stderr`。"
    },
    "agenticNote": {
      "hu": "Sose írj `logger.LogInformation($\"Tool {name}\")`-t! Használj sablont: `logger.LogInformation(\"Tool {Name}\", name)` — különben elvész a strukturált mező!",
      "en": "Never write `logger.LogInformation($\"Tool {name}\")`—use template params so OpenTelemetry captures `Name`!",
      "zh": "切勿写插值日志，应使用模板参数让 OpenTelemetry 自动提取结构化字段！"
    },
    "code": "using System.Text.Json;\n\nstatic void LogStderr(string ev, string tool, int ms)\n    => Console.Error.WriteLine(JsonSerializer.Serialize(new { ev, tool, ms }));\n\nLogStderr(\"tool_call\", \"weather\", 9);",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "stream",
            "v": "Console.Error (stderr)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az MCP stdio szerverekben `Console.Error` a naplócsatorna, `Console.Out` a JSON-RPC!",
          "en": "In .NET stdio MCP servers, `Console.Error` carries logs while `Console.Out` carries JSON-RPC!",
          "zh": "在 .NET stdio MCP 服务器中，`Console.Error` 输出日志，`Console.Out` 专供 JSON-RPC！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "json",
            "v": "structured log"
          }
        ],
        "out": [
          "{\"ev\":\"tool_call\",\"tool\":\"weather\",\"ms\":9}"
        ],
        "explain": {
          "hu": "Géppel kereshető JSON sor Application Insights / OpenTelemetry számára.",
          "en": "Machine-queryable JSON line for OpenTelemetry and Seq/Grafana.",
          "zh": "面向 OpenTelemetry 的机器可读 JSON 日志。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "stdout",
            "v": "100% clean"
          }
        ],
        "out": [
          "{\"ev\":\"tool_call\",\"tool\":\"weather\",\"ms\":9}"
        ],
        "explain": {
          "hu": "Nulla protokoll-ütközés MCP kliensekkel.",
          "en": "Zero protocol framing corruption with MCP hosts.",
          "zh": "绝不干扰 MCP 协议帧。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a hiba a `logger.LogInformation($\"Called {tool} in {ms}ms\")` sorban?",
        "en": "What is wrong with `logger.LogInformation($\"Called {tool} in {ms}ms\")`?",
        "zh": "`logger.LogInformation($\"Called {tool} in {ms}ms\")` 写法存在什么问题？"
      },
      "opts": [
        {
          "hu": "Elveszíti a strukturált kulcs-érték mezőket és akkor is allokál stringet, ha a log szint ki van kapcsolva",
          "en": "Loses structured property fields and allocates strings even when the log level is disabled",
          "zh": "丢失结构化字段元数据，且即使日志级别未开启也会产生字符串分配"
        },
        {
          "hu": "Fordítási hibát okoz",
          "en": "Does not compile",
          "zh": "无法编译"
        },
        {
          "hu": "Törli a konzolt",
          "en": "Clears the console",
          "zh": "清空控制台"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `[LoggerMessage]` source generator ráadásul 0 allokációval naplóz produkcióban.",
        "en": "Pairing message templates with `[LoggerMessage]` source generation yields zero-allocation logging.",
        "zh": "模板日志配合 `[LoggerMessage]` 源码生成器可实现生产级零分配日志。"
      }
    }
  },
  {
    "id": "cs-19",
    "num": 19,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "`async`/`await`, `Task` és `CancellationToken`",
      "en": "`async`/`await`, `Task` & `CancellationToken`",
      "zh": "`async`/`await`、`Task` 与 `CancellationToken`"
    },
    "summary": {
      "hu": "Nem-blokkoló aszinkron I/O — miért tilos az `.Result` és `.Wait()`!",
      "en": "Non-blocking async I/O—and why `.Result`/`.Wait()` causes thread-pool starvation and deadlocks!",
      "zh": "非阻塞异步 I/O，以及为什么严禁调用 `.Result` 与 `.Wait()` 引发死锁！"
    },
    "agenticNote": {
      "hu": "Mindig fogadj el `CancellationToken ct = default` paramétert minden `async Task` metódusban — az ASP.NET és az ágensek ezen át állítják le a félbehagyott munkát!",
      "en": "Accept `CancellationToken ct = default` on every `async Task` method so aborted requests stop immediately!",
      "zh": "每个 `async Task` 方法都应接受 `CancellationToken ct = default`，确保取消请求即时生效！"
    },
    "code": "static async Task<string> FetchAsync(string name, CancellationToken ct = default)\n{\n    await Task.Delay(10, ct);\n    return $\"{name}:ok\";\n}\n\nusing var cts = new CancellationTokenSource(TimeSpan.FromSeconds(2));\nConsole.WriteLine(await FetchAsync(\"Park\", cts.Token));",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "signature",
            "v": "async Task<string>(..., CancellationToken)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kerüld az `async void`-ot (kivéve UI eseményeknél) — mindig `Task` vagy `Task<T>` legyen a visszatérési típus!",
          "en": "Avoid `async void`—always return `Task` or `Task<T>` so exceptions propagate cleanly!",
          "zh": "严禁 `async void`（UI 事件除外），始终返回 `Task`/`Task<T>` 确保异常可捕获！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "ct",
            "v": "propagated to Task.Delay"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a 2 másodperces időkorlát lejárna, a `Task.Delay` azonnal megszakad.",
          "en": "Passing `ct` aborts `Task.Delay` immediately on timeout.",
          "zh": "向下透传 `ct`，超时瞬间立即取消等待。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "result",
            "v": "\"Park:ok\""
          }
        ],
        "out": [
          "Park:ok"
        ],
        "explain": {
          "hu": "Nulla blokkolt thread-pool szál.",
          "en": "Zero blocked thread-pool threads.",
          "zh": "零阻塞线程池线程。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes `.Result` vagy `.Wait()` hívása egy `Task`-on aszinkron .NET szerverben?",
        "en": "Why is calling `.Result` or `.Wait()` on a `Task` dangerous inside a .NET server?",
        "zh": "在 .NET 服务端对 `Task` 调用 `.Result` 或 `.Wait()` 为何很危险？"
      },
      "opts": [
        {
          "hu": "Blokkolja a thread-pool szálat (sync-over-async), ami szál-kiéhezéshez és holtponthoz vezet",
          "en": "Blocks thread-pool threads (sync-over-async), causing thread starvation and deadlocks",
          "zh": "引发同步阻塞异步（sync-over-async），导致线程池饥饿与死锁"
        },
        {
          "hu": "Törli a visszatérési értéket",
          "en": "Discards the return value",
          "zh": "丢弃返回值"
        },
        {
          "hu": "Csak Windows-on létezik",
          "en": "Windows only",
          "zh": "仅限 Windows"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj végig `async`/`await`-et („async all the way down”).",
        "en": "Go async all the way down—never block synchronously on async tasks.",
        "zh": "坚持“自顶向下全链路异步”，绝不同步阻塞异步任务。"
      }
    }
  },
  {
    "id": "cs-20",
    "num": 20,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "Párhuzamos `Task.WhenAll` & .NET 9 `Task.WhenEach`",
      "en": "`Task.WhenAll` & .NET 9 `Task.WhenEach`",
      "zh": "`Task.WhenAll` 与 .NET 9 新增 `Task.WhenEach`"
    },
    "summary": {
      "hu": "Párhuzamos fan-out és eredmények azonnali feldolgozása beérkezési sorrendben.",
      "en": "Parallel fan-out and streaming results as each task finishes via .NET 9 `Task.WhenEach`.",
      "zh": "并发扇出并借助 .NET 9 `Task.WhenEach` 按完成顺序实时流式处理结果。"
    },
    "agenticNote": {
      "hu": "A .NET 9 `Task.WhenEach` ideális többágenses rajnál: az első kész kutató-ágens eredményét azonnal feldolgozhatod!",
      "en": ".NET 9 `Task.WhenEach` shines in multi-agent fan-out: process each subagent's findings the instant it finishes!",
      "zh": ".NET 9 `Task.WhenEach` 在多智能体并发中大放异彩：哪个子智能体先完成就立刻处理！"
    },
    "code": "static async Task<string> PollAsync(string name, int ms)\n{\n    await Task.Delay(ms);\n    return $\"{name}:200\";\n}\n\nTask<string>[] tasks = [PollAsync(\"docs\", 20), PollAsync(\"api\", 5)];\nawait foreach (var done in Task.WhenEach(tasks))\n    Console.WriteLine(await done);",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "fan-out",
            "v": "2 concurrent tasks"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindkét lekérdezés egyszerre indul el.",
          "en": "Both async polls start concurrently.",
          "zh": "两个异步任务同时并发启动。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": ".NET 9",
            "v": "Task.WhenEach(tasks)"
          }
        ],
        "out": [
          "api:200"
        ],
        "explain": {
          "hu": "A gyorsabb `api` (5ms) azonnal beérkezik anélkül, hogy megvárná a `docs`-t!",
          "en": "Faster `api` (5ms) yields immediately without waiting for `docs`!",
          "zh": "更快的 `api`（5ms）率先就绪并立即输出，无需等待 `docs`！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "done",
            "v": "2 / 2 streamed"
          }
        ],
        "out": [
          "api:200",
          "docs:200"
        ],
        "explain": {
          "hu": "Tiszta, allokációbarát .NET 9 aszinkron koordináció.",
          "en": "Clean, low-latency .NET 9 async coordination.",
          "zh": "简洁且低延迟的 .NET 9 并发协调。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miben különbözik a .NET 9 `Task.WhenEach(tasks)` a `Task.WhenAll(tasks)`-tól?",
        "en": "How does .NET 9 `Task.WhenEach(tasks)` differ from `Task.WhenAll(tasks)`?",
        "zh": ".NET 9 的 `Task.WhenEach(tasks)` 与 `Task.WhenAll(tasks)` 有何不同？"
      },
      "opts": [
        {
          "hu": "A `WhenEach` befejezési sorrendben, egyesével adja vissza a feladatokat (`await foreach`), nem vár a leglassabbra",
          "en": "`WhenEach` streams tasks via `await foreach` as each completes instead of waiting for the slowest",
          "zh": "`WhenEach` 通过 `await foreach` 按完成顺序逐个产出，无需苦等最慢任务"
        },
        {
          "hu": "A `WhenEach` sorosan futtatja a feladatokat",
          "en": "`WhenEach` runs tasks sequentially",
          "zh": "`WhenEach` 串行执行任务"
        },
        {
          "hu": "A `WhenEach` eldobja a hibákat",
          "en": "`WhenEach` swallows exceptions",
          "zh": "`WhenEach` 吞掉异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kiváló minta progresszív UI frissítéshez és többágenses válasz-összesítéshez.",
        "en": "Ideal for progressive UI streaming and responsive multi-agent aggregation.",
        "zh": "非常适合渐进式流式 UI 与多智能体结果聚合。"
      }
    }
  },
  {
    "id": "cs-21",
    "num": 21,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "`System.Threading.Channels` termelő-fogyasztó csővezeték",
      "en": "`System.Threading.Channels` Pipelines",
      "zh": "`System.Threading.Channels` 高性能异步通道"
    },
    "summary": {
      "hu": "Korlátos (`BoundedChannelOptions`) aszinkron sor visszanyomással (backpressure).",
      "en": "Bounded async producer-consumer channels with built-in backpressure.",
      "zh": "内置背压控制的有界异步生产者-消费者通道。"
    },
    "agenticNote": {
      "hu": "A `Channel.CreateBounded<T>(capacity)` a .NET modern, lock-free alternatívája a régi blokkoló soroknak!",
      "en": "`Channel.CreateBounded<T>` is .NET's modern async-native alternative to blocking queues!",
      "zh": "`Channel.CreateBounded<T>` 是 .NET 现代异步原生的有界通道，全面取代阻塞队列！"
    },
    "code": "using System.Threading.Channels;\n\nvar ch = Channel.CreateBounded<string>(4);\nawait ch.Writer.WriteAsync(\"Park:-2C\");\nch.Writer.Complete();\nawait foreach (var msg in ch.Reader.ReadAllAsync())\n    Console.WriteLine($\"received: {msg}\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "channel",
            "v": "Bounded(4) with backpressure"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A korlátos kapacitás megvédi a memóriát gyors termelő és lassú fogyasztó esetén.",
          "en": "Bounded capacity applies async backpressure when producers outpace consumers.",
          "zh": "有界容量在生产过快时自动施加异步背压，保护内存。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "Complete()",
            "v": "graceful EOF"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Writer.Complete()` tisztán lezárja az `await foreach` ciklust.",
          "en": "`Writer.Complete()` signals clean end-of-stream to `ReadAllAsync()`.",
          "zh": "`Writer.Complete()` 优雅通知消费端结束循环。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "msg",
            "v": "\"Park:-2C\""
          }
        ],
        "out": [
          "received: Park:-2C"
        ],
        "explain": {
          "hu": "Szálbiztos, nagy sebességű aszinkron kommunikáció.",
          "en": "Thread-safe, high-throughput async messaging.",
          "zh": "线程安全的高吞吐异步消息传递。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `Channel.CreateBounded<T>`-t használni `CreateUnbounded<T>` helyett produkcióban?",
        "en": "Why prefer `Channel.CreateBounded<T>` over `CreateUnbounded<T>` in production?",
        "zh": "生产环境中为何推荐 `Channel.CreateBounded<T>` 而非 `CreateUnbounded<T>`？"
      },
      "opts": [
        {
          "hu": "Visszanyomást (backpressure) biztosít és megakadályozza a korlátlan memóriafogyasztást (OOM)",
          "en": "Provides backpressure and prevents unbounded queue growth from causing OutOfMemory",
          "zh": "提供背压机制，防止队列无限膨胀导致内存溢出（OOM）"
        },
        {
          "hu": "Csak `CreateBounded` támogatja az `async`-ot",
          "en": "Only bounded channels support `async`",
          "zh": "只有有界通道支持异步"
        },
        {
          "hu": "Gyorsabban törli az üzeneteket",
          "en": "Deletes messages faster",
          "zh": "删除消息更快"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A korlátlan sorok terhelési csúcsban elfogyasztják az egész RAM-ot; a korlátos csatorna stabilan tartja a rendszert.",
        "en": "Unbounded queues OOM under traffic spikes; bounded channels keep memory flat.",
        "zh": "无界队列在流量洪峰下极易 OOM，有界通道让内存曲线平稳可控。"
      }
    }
  },
  {
    "id": "cs-22",
    "num": 22,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "Korlátozott párhuzamosság: `SemaphoreSlim` & `Interlocked`",
      "en": "Rate Limiting with `SemaphoreSlim` & `Interlocked`",
      "zh": "`SemaphoreSlim` 并发限流与 `Interlocked` 原子计数"
    },
    "summary": {
      "hu": "Aszinkron párhuzamossági korlát API-khoz és lock-free atomi számlálók.",
      "en": "Async concurrency caps for LLM APIs paired with lock-free `Interlocked` counters.",
      "zh": "为大模型 API 设置异步并发上限与无锁 `Interlocked` 原子计费。"
    },
    "agenticNote": {
      "hu": "Mindig tedd a `sem.Release()` hívást `try { ... } finally { sem.Release(); }` blokkba, különben egy kivétel örökre elfogyasztja a slotot!",
      "en": "Always place `sem.Release()` inside `finally` so an exception can never leak a semaphore slot!",
      "zh": "务必将 `sem.Release()` 放在 `finally` 块中，防止异常导致信号量槽位永久泄漏！"
    },
    "code": "using var sem = new SemaphoreSlim(2, 2);\nint totalTokens = 0;\nawait sem.WaitAsync();\ntry\n{\n    Interlocked.Add(ref totalTokens, 400);\n}\nfinally { sem.Release(); }\nConsole.WriteLine($\"tokens={Volatile.Read(ref totalTokens)}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "SemaphoreSlim",
            "v": "max 2 concurrent"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `WaitAsync()` nem blokkolja az OS szálat várakozás közben.",
          "en": "`WaitAsync()` awaits asynchronously without pinning a thread-pool thread.",
          "zh": "`WaitAsync()` 异步等待而不占用线程池线程。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "Interlocked",
            "v": "lock-free +400"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `Interlocked.Add` hardveres atomi művelettel növeli a költségszámlálót.",
          "en": "`Interlocked.Add` updates spend safely across threads with no lock.",
          "zh": "`Interlocked.Add` 跨线程无锁精准累加 token 消耗。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "released",
            "v": "finally guaranteed"
          }
        ],
        "out": [
          "tokens=400"
        ],
        "explain": {
          "hu": "A `finally` garantálja, hogy kivétel esetén sem ragad be a szemafor.",
          "en": "`finally` guarantees the slot releases even if the API call throws.",
          "zh": "`finally` 保证哪怕接口抛异常也会归还并发槽位。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha kivétel keletkezik `await sem.WaitAsync()` után és `sem.Release()` NINCS `finally` blokkban?",
        "en": "What happens if an exception is thrown after `await sem.WaitAsync()` and `sem.Release()` is NOT in `finally`?",
        "zh": "若 `await sem.WaitAsync()` 之后抛异常且 `sem.Release()` 不在 `finally` 中会怎样？"
      },
      "opts": [
        {
          "hu": "A szemafor slot örökre elszivárog, és a szerver végül holtpontba (deadlock) kerül",
          "en": "The semaphore slot leaks permanently until all future requests deadlock",
          "zh": "信号量槽位永久泄漏，最终导致所有后续请求永久死锁"
        },
        {
          "hu": "A .NET automatikusan feloldja",
          "en": ".NET auto-releases it",
          "zh": ".NET 会自动释放"
        },
        {
          "hu": "Semmi baj nem történik",
          "en": "Nothing happens",
          "zh": "没有任何影响"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `try / finally { sem.Release(); }` kötelező minta minden aszinkron `SemaphoreSlim`-nél.",
        "en": "`try / finally { sem.Release(); }` is mandatory whenever acquiring `SemaphoreSlim`.",
        "zh": "使用 `SemaphoreSlim` 时 `try / finally { sem.Release(); }` 是不可省略的铁律。"
      }
    }
  },
  {
    "id": "cs-23",
    "num": 23,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "`IAsyncEnumerable<T>` token-streaming (`yield return`)",
      "en": "`IAsyncEnumerable<T>` Async Token Streams",
      "zh": "`IAsyncEnumerable<T>` 异步流式生成"
    },
    "summary": {
      "hu": "Valós idejű aszinkron adatfolyamok `[EnumeratorCancellation]` leállítással.",
      "en": "Real-time async streams with `[EnumeratorCancellation]` token propagation.",
      "zh": "支持 `[EnumeratorCancellation]` 取消透传的实时异步数据流。"
    },
    "agenticNote": {
      "hu": "Az `IAsyncEnumerable<string>` a Semantic Kernel és a `Microsoft.Extensions.AI` hivatalos streaming visszatérési típusa!",
      "en": "`IAsyncEnumerable<string>` is the official streaming return type across Semantic Kernel and `Microsoft.Extensions.AI`!",
      "zh": "`IAsyncEnumerable<string>` 是 Semantic Kernel 与 `Microsoft.Extensions.AI` 官方标准的流式返回类型！"
    },
    "code": "using System.Runtime.CompilerServices;\n\nstatic async IAsyncEnumerable<string> StreamAsync([EnumeratorCancellation] CancellationToken ct = default)\n{\n    foreach (var tok in new[] { \"C# 13 \", \"streams \", \"cleanly!\" })\n    {\n        await Task.Delay(5, ct);\n        yield return tok;\n    }\n}\n\nawait foreach (var chunk in StreamAsync()) Console.Write(chunk);\nConsole.WriteLine();",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "attr",
            "v": "[EnumeratorCancellation]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az attribútum továbbítja a `.WithCancellation(ct)` tokent a generátor belsejébe.",
          "en": "`[EnumeratorCancellation]` wires `.WithCancellation(ct)` straight into the iterator.",
          "zh": "`[EnumeratorCancellation]` 将消费端的取消令牌自动透传至迭代器内部。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "yield return",
            "v": "non-blocking token emit"
          }
        ],
        "out": [
          "C# 13 streams cleanly!"
        ],
        "explain": {
          "hu": "Minden token azonnal megjelenik a kliensnél, teljes válasz megvárása nélkül.",
          "en": "Each token streams out immediately without buffering the full completion.",
          "zh": "每个 token 即刻流式吐出，无需等待整段生成结束。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "consume",
            "v": "await foreach"
          }
        ],
        "out": [
          "C# 13 streams cleanly!"
        ],
        "explain": {
          "hu": "Közvetlenül kiadható ASP.NET Core SSE végpontként is.",
          "en": "Plugs directly into ASP.NET Core Minimal API streaming endpoints.",
          "zh": "可直接接入 ASP.NET Core 极简 API 流式响应。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mire szolgál az `[EnumeratorCancellation]` attribútum egy `IAsyncEnumerable<T>` metódusban?",
        "en": "What is the purpose of `[EnumeratorCancellation]` on an `IAsyncEnumerable<T>` method?",
        "zh": "`IAsyncEnumerable<T>` 方法参数上的 `[EnumeratorCancellation]` 有何作用？"
      },
      "opts": [
        {
          "hu": "Összeköti a fogyasztó `.WithCancellation(ct)` tokenjét az aszinkron iterátor belső `CancellationToken`-jével",
          "en": "Connects a consumer's `.WithCancellation(ct)` token into the async iterator's `CancellationToken`",
          "zh": "将调用方传入 `.WithCancellation(ct)` 的取消令牌自动注入异步迭代器内部"
        },
        {
          "hu": "Letiltja a `yield return`-t",
          "en": "Disables `yield return`",
          "zh": "禁用 `yield return`"
        },
        {
          "hu": "Szinkron listává alakítja",
          "en": "Converts to a sync List",
          "zh": "转换为同步 List"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Enélkül a kliens lecsatlakozásakor (pl. böngésző bezárása) az LLM streaming tovább futna a háttérben.",
        "en": "Without it, client disconnects would not cancel the upstream LLM stream.",
        "zh": "缺少该属性时，客户端断开连接后上游大模型流仍会继续浪费算力。"
      }
    }
  },
  {
    "id": "cs-24",
    "num": 24,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "C# 13 `System.Threading.Lock` típus",
      "en": "C# 13 & .NET 9 `System.Threading.Lock`",
      "zh": "C# 13 / .NET 9 新型 `System.Threading.Lock`"
    },
    "summary": {
      "hu": "Gyorsabb, dedikált `Lock` objektum a régi `object` monitor helyett.",
      "en": "Faster, dedicated `System.Threading.Lock` replacing legacy `lock (new object())`.",
      "zh": "更快、专用的 `System.Threading.Lock` 全面取代旧式 `lock (object)`。"
    },
    "agenticNote": {
      "hu": "A `Lock` elkerüli, hogy véletlenül értéktípuson vagy `string`-en lockolj — és gyorsabb a .NET 9 futtatókörnyezetben!",
      "en": "`System.Threading.Lock` prevents locking on arbitrary objects/strings and runs faster in .NET 9!",
      "zh": "`System.Threading.Lock` 防止误锁字符串或值类型，且在 .NET 9 中性能更高！"
    },
    "code": "using System.Threading;\n\nvar gate = new Lock();\nint count = 0;\nlock (gate) { count++; }\nConsole.WriteLine($\"guarded count={count}\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": ".NET 9",
            "v": "System.Threading.Lock"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A C# 13 fordító felismeri a `Lock` típust és `gate.EnterScope()` struktúrára fordítja.",
          "en": "C# 13 recognizes `System.Threading.Lock` and lowers `lock (gate)` to `gate.EnterScope()`.",
          "zh": "C# 13 编译器自动识别 `Lock` 并将其编译为高效的 `EnterScope()`。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "critical",
            "v": "sync only (never await inside lock!)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Emlékezz: `lock` blokkon belül tilos `await`-elni — aszinkron zároláshoz használj `SemaphoreSlim(1, 1)`-et!",
          "en": "Remember: never `await` inside `lock`—use `SemaphoreSlim(1, 1)` for async critical sections!",
          "zh": "切记：`lock` 块内禁止 `await`，异步临界区请使用 `SemaphoreSlim(1, 1)`！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "count",
            "v": "1"
          }
        ],
        "out": [
          "guarded count=1"
        ],
        "explain": {
          "hu": "Modern, tiszta .NET 9 szinkronizáció.",
          "en": "Modern, low-overhead .NET 9 synchronization.",
          "zh": "现代低开销的 .NET 9 同步原语。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit használj aszinkron kritikus szakasz védelmére, ahol `await` is szerepel C#-ban?",
        "en": "What should you use instead of `lock` when a critical section needs `await` in C#?",
        "zh": "在 C# 中如果临界区内部需要 `await`，应使用什么替代 `lock`？"
      },
      "opts": [
        {
          "hu": "`SemaphoreSlim(1, 1)` + `await sem.WaitAsync()` + `finally { sem.Release(); }`",
          "en": "`SemaphoreSlim(1, 1)` with `await sem.WaitAsync()` and `finally { sem.Release(); }`",
          "zh": "`SemaphoreSlim(1, 1)` 配合 `await sem.WaitAsync()` 与 `finally { sem.Release(); }`"
        },
        {
          "hu": "`lock (this)`",
          "en": "`lock (this)`",
          "zh": "`lock (this)`"
        },
        {
          "hu": "`Thread.Sleep(100)`",
          "en": "`Thread.Sleep(100)`",
          "zh": "`Thread.Sleep(100)`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A C# fordító eleve megtiltja az `await`-et `lock` belsejében, mert a folytatás más szálon futhat.",
        "en": "C# forbids `await` inside `lock` because continuations may resume on a different thread.",
        "zh": "C# 禁止在 `lock` 内 `await`，因为异步恢复可能切换至其他线程。"
      }
    }
  },
  {
    "id": "cs-25",
    "num": 25,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "`.csproj`, NuGet lockfájlok & Roslyn elemzők",
      "en": "`.csproj`, Central Package Management & Analyzers",
      "zh": "`.csproj`、中央包管理与 Roslyn 静态分析"
    },
    "summary": {
      "hu": "Reprodukálható `Directory.Packages.props` és beépített `<AnalysisLevel>latest-recommended</AnalysisLevel>`.",
      "en": "Reproducible package versions and built-in Roslyn code quality analyzers.",
      "zh": "可复现依赖版本管理与内置 Roslyn 代码质量分析器。"
    },
    "agenticNote": {
      "hu": "Az `<AnalysisLevel>latest-recommended</AnalysisLevel>` automatikusan figyelmezteti a C# ágenst biztonsági és teljesítmény-hibákra!",
      "en": "`<AnalysisLevel>latest-recommended</AnalysisLevel>` catches security and performance bugs automatically!",
      "zh": "开启 `<AnalysisLevel>latest-recommended</AnalysisLevel>` 可自动拦截安全与性能反模式！"
    },
    "code": "string csproj = \"\"\"\n<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <TargetFramework>net9.0</TargetFramework>\n    <Nullable>enable</Nullable>\n    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>\n\"\"\";\nConsole.WriteLine($\"Manifest ready ({csproj.Length} chars)\");",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "TFM",
            "v": "net9.0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A modern SDK-stílusú `.csproj` rövid, tiszta és ember/ágens által is könnyen szerkeszthető.",
          "en": "Modern SDK-style `.csproj` files are minimal and cleanly editable by humans and agents.",
          "zh": "现代 SDK 风格 `.csproj` 精简清晰，极易被人类与智能体维护。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "gate",
            "v": "TreatWarningsAsErrors=true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden nullability és biztonsági figyelmeztetés megállítja a hibás buildet.",
          "en": "Every nullability and analyzer warning gates the build cleanly.",
          "zh": "任何可空与安全告警都会立即阻断构建。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "verify",
            "v": "dotnet build && dotnet test"
          }
        ],
        "out": [
          "Manifest ready (177 chars)"
        ],
        "explain": {
          "hu": "Egyetlen parancs ellenőrzi a teljes .NET megoldást.",
          "en": "One command verifies build, analyzers, and tests.",
          "zh": "一条命令完成编译、静态分析与单元测试校验。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mire szolgál a `Directory.Packages.props` többprojektes .NET megoldásokban?",
        "en": "What is `Directory.Packages.props` used for in multi-project .NET solutions?",
        "zh": "多项目 .NET 解决方案中的 `Directory.Packages.props` 有何用途？"
      },
      "opts": [
        {
          "hu": "Központi NuGet verziókezelés (Central Package Management) — minden projekt azonos csomagverziót használ",
          "en": "Central Package Management so every project pins identical NuGet package versions",
          "zh": "中央 NuGet 包版本管理，确保所有子项目锁定一致的依赖版本"
        },
        {
          "hu": "CSS stílusok tárolására",
          "en": "Storing CSS files",
          "zh": "存放 CSS 样式"
        },
        {
          "hu": "Adatbázis mentésre",
          "en": "Database backups",
          "zh": "数据库备份"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Elkerüli a verzió-eltéréseket API, MCP szerver és teszt projektek között.",
        "en": "Prevents dependency version drift across API, MCP server, and test projects.",
        "zh": "彻底避免 API、MCP 服务器与测试项目之间的依赖版本漂移。"
      }
    }
  },
  {
    "id": "cs-26",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "ASP.NET Core 9 Minimal API & OpenAPI",
      "en": "ASP.NET Core 9 Minimal APIs & OpenAPI",
      "zh": "ASP.NET Core 9 极简 API 与原生 OpenAPI"
    },
    "summary": {
      "hu": "Villámgyors, típusos végpontok `TypedResults`-szal és beépített .NET 9 `AddOpenApi()`-val.",
      "en": "Ultra-fast typed endpoints with `TypedResults` and built-in .NET 9 `AddOpenApi()`.",
      "zh": "基于 `TypedResults` 与 .NET 9 内置 `AddOpenApi()` 的超高速强类型接口。"
    },
    "agenticNote": {
      "hu": "A .NET 9 natív OpenAPI dokumentuma közvetlenül átadható Semantic Kernel vagy MCP klienseknek eszközként!",
      "en": ".NET 9's built-in OpenAPI document plugs directly into Semantic Kernel and MCP tool importers!",
      "zh": ".NET 9 原生生成的 OpenAPI 文档可直接导入 Semantic Kernel 与 MCP 工具目录！"
    },
    "code": "public sealed record HealthOut(string Status, string Runtime);\nstatic HealthOut HandleHealth() => new(\"ok\", \".NET 9\");\n\nvar res = HandleHealth();\nConsole.WriteLine($\"GET /health -> 200 {res}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "DTO",
            "v": "HealthOut record"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `TypedResults.Ok(new HealthOut(...))` fordítási időben dokumentálja az OpenAPI választ.",
          "en": "`TypedResults.Ok(...)` documents exact OpenAPI response schemas at compile time.",
          "zh": "`TypedResults.Ok(...)` 在编译期精确描述 OpenAPI 响应模型。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "route",
            "v": "app.MapGet(\"/health\", HandleHealth)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A tiszta handler függvény `WebApplicationFactory` nélkül is 1 sorban unit-tesztelhető.",
          "en": "Extracting handlers as pure methods makes unit tests effortless.",
          "zh": "将路由处理器抽离为纯方法，极易进行单元测试。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "200 OK",
            "v": "HealthOut"
          }
        ],
        "out": [
          "GET /health -> 200 HealthOut { Status = ok, Runtime = .NET 9 }"
        ],
        "explain": {
          "hu": "Kestrel szerverrel másodpercenként több százezer kérésre képes.",
          "en": "Powered by Kestrel for hundreds of thousands of requests per second.",
          "zh": "依托 Kestrel 引擎轻松支撑每秒数十万并发请求。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös `TypedResults.Ok(...)` a sima `Results.Ok(...)`-kal szemben ASP.NET Core 9-ben?",
        "en": "Why prefer `TypedResults.Ok(...)` over `Results.Ok(...)` in ASP.NET Core 9?",
        "zh": "ASP.NET Core 9 中为何推荐 `TypedResults.Ok(...)` 替代 `Results.Ok(...)`？"
      },
      "opts": [
        {
          "hu": "Konkrét visszatérési típust ad, így a unit tesztek és az OpenAPI generátor pontosan ismerik a státuszkódot és modellt",
          "en": "Returns a concrete typed result so unit tests and OpenAPI automatically know status codes and payloads",
          "zh": "返回具体强类型结果，使单元测试与 OpenAPI 自动推导状态码和响应结构"
        },
        {
          "hu": "Kikapcsolja a JSON szerializációt",
          "en": "Disables JSON serialization",
          "zh": "关闭 JSON 序列化"
        },
        {
          "hu": "Csak SOAP-hoz működik",
          "en": "SOAP only",
          "zh": "仅用于 SOAP"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Típusbiztonság és automatikus API dokumentáció kéz a kézben.",
        "en": "Strong typing, cleaner unit assertions, and accurate OpenAPI metadata in one step.",
        "zh": "一步兼得强类型安全、清晰测试断言与精准 OpenAPI 文档。"
      }
    }
  },
  {
    "id": "cs-27",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`IHttpClientFactory` & `Microsoft.Extensions.Http.Resilience`",
      "en": "`IHttpClientFactory` & Standard Resilience",
      "zh": "`IHttpClientFactory` 与标准弹性重试策略"
    },
    "summary": {
      "hu": "Miért ne példányosíts `new HttpClient()`-et minden kérésben — socket kimerülés elleni védelem + Polly.",
      "en": "Prevent socket exhaustion with `IHttpClientFactory` and `.AddStandardResilienceHandler()`.",
      "zh": "使用 `IHttpClientFactory` 防止套接字耗尽，一键启用标准弹性重试。"
    },
    "agenticNote": {
      "hu": "Az `.AddStandardResilienceHandler()` 1 sorban ad exponenciális retry-t, jittert, circuit breakert és timeoutot LLM hívásokhoz!",
      "en": "`.AddStandardResilienceHandler()` adds exponential retry, jitter, circuit breaker, and timeouts in 1 line!",
      "zh": "`.AddStandardResilienceHandler()` 一行代码为大模型请求配上指数重试、抖动、熔断与超时！"
    },
    "code": "// In Program.cs DI:\n// builder.Services.AddHttpClient(\"llm\", c => c.Timeout = TimeSpan.FromSeconds(15))\n//     .AddStandardResilienceHandler();\n\nvar timeout = TimeSpan.FromSeconds(15);\nConsole.WriteLine($\"Resilient HttpClient configured: timeout={timeout.TotalSeconds}s\");",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "factory",
            "v": "IHttpClientFactory (pooled)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `using new HttpClient()` cikluson belüli hívása elfogyasztja a TIME_WAIT TCP portokat!",
          "en": "Creating `new HttpClient()` per request exhausts ephemeral TCP sockets (`TIME_WAIT`)!",
          "zh": "每次请求都 `new HttpClient()` 会迅速耗尽系统临时 TCP 端口！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "resilience",
            "v": "retry + jitter + circuit breaker"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A .NET 9 standard resilience csomag Polly v8-ra épül, 429 és 5xx hibákra szabva.",
          "en": "Built on Polly v8, tuned automatically for transient 429 and 5xx failures.",
          "zh": "底层基于 Polly v8，自动优雅处理 429 与 5xx 临时故障。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "ready",
            "v": "15s timeout"
          }
        ],
        "out": [
          "Resilient HttpClient configured: timeout=15s"
        ],
        "explain": {
          "hu": "Produkciós stabilitás 2 sor DI konfigurációval.",
          "en": "Production-grade resilience in 2 lines of DI setup.",
          "zh": "仅需 2 行 DI 配置即具备生产级网络韧性。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha minden kérésnél `using var client = new HttpClient()`-et hozol létre nagy terhelés alatt?",
        "en": "What goes wrong if you create `using var client = new HttpClient()` on every request under load?",
        "zh": "高并发下每次请求都 `using var client = new HttpClient()` 会引发什么问题？"
      },
      "opts": [
        {
          "hu": "TCP socket kimerülés (socket exhaustion) a `TIME_WAIT` kapcsolatok felhalmozódása miatt",
          "en": "TCP socket exhaustion as closed connections pile up in `TIME_WAIT`",
          "zh": "大量连接滞留 `TIME_WAIT` 导致系统 TCP 套接字耗尽"
        },
        {
          "hu": "Gyorsabb lesz a DNS",
          "en": "Faster DNS",
          "zh": "DNS 变快"
        },
        {
          "hu": "Nem fordul le .NET 9-ben",
          "en": "Fails to compile in .NET 9",
          "zh": ".NET 9 无法编译"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj `IHttpClientFactory`-t vagy egyetlen megosztott `SocketsHttpHandler`-es klienst `PooledConnectionLifetime`-mal.",
        "en": "Use `IHttpClientFactory` (or a singleton `SocketsHttpHandler` with `PooledConnectionLifetime`).",
        "zh": "应使用 `IHttpClientFactory` 或配置了连接生命周期的单例 `SocketsHttpHandler`。"
      }
    }
  }
];
