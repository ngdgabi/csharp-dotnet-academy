window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "cs-28",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "EF Core 9 & paraméterezett SQL (SQLi-védelem)",
      "en": "EF Core 9 & Parameterized SQL Queries",
      "zh": "EF Core 9 与参数化防注入查询"
    },
    "summary": {
      "hu": "LINQ-alapú ORM, `.AsNoTracking()` gyorsítás és biztonságos `FromSql` interpoláció.",
      "en": "LINQ queries, `.AsNoTracking()` read speedups, and safe `FormattableString` SQL binding.",
      "zh": "LINQ 查询、`.AsNoTracking()` 只读提速与安全 `FormattableString` SQL 参数绑定。"
    },
    "agenticNote": {
      "hu": "Soha ne hívj `FromSqlRaw($\"... {user}\")`-t! Mindig `FromSql($\"... {user}\")`-t használj, ami automatikusan `@p0` paraméterré alakítja!",
      "en": "Never pass interpolated strings to `FromSqlRaw`—use `FromSql($\"... {user}\")`, which auto-parameterizes `@p0`!",
      "zh": "切勿向 `FromSqlRaw` 传插值字符串，改用 `FromSql($\"... {user}\")` 自动生成安全 `@p0` 参数！"
    },
    "code": "string station = \"Park\";\nFormattableString safeSql = $\"SELECT Name, TempC FROM Readings WHERE Name = {station}\";\nConsole.WriteLine($\"Template={safeSql.Format} | Param0={safeSql.GetArgument(0)}\");",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "type",
            "v": "FormattableString (parameterized!)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `FormattableString` külön tartja az SQL sablont (`{0}`) és az argumentumokat (`Park`).",
          "en": "`FormattableString` keeps the SQL template (`{0}`) strictly separated from arguments.",
          "zh": "`FormattableString` 将 SQL 模板与参数值彻底隔离。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "SQLi",
            "v": "prevented automatically"
          }
        ],
        "out": [
          "Template=SELECT Name, TempC FROM Readings WHERE Name = {0} | Param0=Park"
        ],
        "explain": {
          "hu": "Az EF Core 9 ebből `@p0 = 'Park'` paraméterezett SQL utasítást készít.",
          "en": "EF Core 9 translates `{0}` into a parameterized `@p0` database binding.",
          "zh": "EF Core 9 会将其转换为参数化 `@p0` 查询。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "perf",
            "v": ".AsNoTracking() for reads"
          }
        ],
        "out": [
          "Template=SELECT Name, TempC FROM Readings WHERE Name = {0} | Param0=Park"
        ],
        "explain": {
          "hu": "Csak olvasó API lekérdezéseknél `.AsNoTracking()` jelentősen csökkenti a memóriahasználatot.",
          "en": "Adding `.AsNoTracking()` to read-only queries skips change-tracker overhead.",
          "zh": "只读查询加 `.AsNoTracking()` 可跳过实体变更跟踪，显著提速。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség az EF Core `FromSql($\"... {x}\")` és a `FromSqlRaw($\"... {x}\")` között?",
        "en": "What is the critical security difference between EF Core `FromSql($\"... {x}\")` and `FromSqlRaw($\"... {x}\")`?",
        "zh": "EF Core 中 `FromSql($\"... {x}\")` 与 `FromSqlRaw($\"... {x}\")` 的关键安全区别是什么？"
      },
      "opts": [
        {
          "hu": "A `FromSql` `FormattableString`-ként biztonságos SQL paraméterré alakítja `x`-et; a `FromSqlRaw` nyers stringként SQL injekcióra sebezhető!",
          "en": "`FromSql` binds `x` safely as a SQL parameter via `FormattableString`; `FromSqlRaw` concatenates raw text (SQLi risk)!",
          "zh": "`FromSql` 通过 `FormattableString` 安全参数化；`FromSqlRaw` 直接拼串存在 SQL 注入高危！"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        },
        {
          "hu": "A `FromSqlRaw` gyorsabb paraméterezést csinál",
          "en": "`FromSqlRaw` parameterizes faster",
          "zh": "`FromSqlRaw` 参数化更快"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A C# típusrendszere a `FormattableString` révén fordítási időben segít kivédeni az SQL injekciót.",
        "en": "C#'s `FormattableString` type turns safe SQL parameterization into a natural idiom.",
        "zh": "C# 借助 `FormattableString` 让防注入参数化成为自然语法。"
      }
    }
  },
  {
    "id": "cs-29",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Opciók, titkok & `IOptions<T>` validáció",
      "en": "Typed Config with `IOptions<T>` & Validation",
      "zh": "强类型配置 `IOptions<T>` 与启动期校验"
    },
    "summary": {
      "hu": "Környezeti változók, User Secrets és `ValidateOnStart()` hibás konfiguráció ellen.",
      "en": "Strongly typed settings, User Secrets, and `ValidateOnStart()` fail-fast checks.",
      "zh": "强类型配置、用户机密与 `ValidateOnStart()` 启动期快速失败校验。"
    },
    "agenticNote": {
      "hu": "Használj `ValidateDataAnnotations().ValidateOnStart()`-ot, így hiányzó API-kulcsnál a szerver azonnal induláskor szól, nem az első felhasználónál!",
      "en": "Call `ValidateDataAnnotations().ValidateOnStart()` so missing API keys fail at startup, never mid-traffic!",
      "zh": "使用 `ValidateDataAnnotations().ValidateOnStart()`，缺密钥在启动时立刻暴露而非拖到线上请求！"
    },
    "code": "public sealed class AgentOptions\n{\n    public required string Model { get; init; }\n    public int MaxSteps { get; init; } = 6;\n}\n\nvar opts = new AgentOptions { Model = \"gpt-4o-mini\" };\nConsole.WriteLine($\"Model={opts.Model} MaxSteps={opts.MaxSteps}\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "required",
            "v": "compile-time mandatory init"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A C# `required` kulcsszó fordítási időben kikényszeríti a `Model` megadását.",
          "en": "C#'s `required` modifier forces callers to set `Model` at compile time.",
          "zh": "C# `required` 修饰符在编译期强制要求初始化 `Model`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "opts",
            "v": "immutable after init"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `init` setter megakadályozza a konfiguráció futásidejű átírását.",
          "en": "`init`-only setters prevent accidental runtime config mutation.",
          "zh": "`init` 属性防止配置在运行时被意外篡改。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "out",
            "v": "Model=gpt-4o-mini MaxSteps=6"
          }
        ],
        "out": [
          "Model=gpt-4o-mini MaxSteps=6"
        ],
        "explain": {
          "hu": "Fejlesztéskor `dotnet user-secrets set` védi a kulcsokat a Git repótól.",
          "en": "In local dev, `dotnet user-secrets set` keeps secrets strictly outside Git.",
          "zh": "本地开发用 `dotnet user-secrets set` 将密钥彻底隔绝于 Git 仓库外。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit biztosít a `.ValidateOnStart()` hívás `IOptions<T>` regisztrációnál ASP.NET Core-ban?",
        "en": "What does `.ValidateOnStart()` guarantee when registering `IOptions<T>` in ASP.NET Core?",
        "zh": "在 ASP.NET Core 注册 `IOptions<T>` 时调用 `.ValidateOnStart()` 能保证什么？"
      },
      "opts": [
        {
          "hu": "Azonnal alkalmazásindításkor ellenőrzi a beállításokat és hibával leáll, ha hiányzik kötelező mező",
          "en": "Validates config eagerly on boot and fails fast if required settings are missing or invalid",
          "zh": "在应用启动时立即校验配置，缺少必填项或非法时快速失败"
        },
        {
          "hu": "Kijavítja a hibás API-kulcsot",
          "en": "Auto-repairs wrong API keys",
          "zh": "自动修复错误密钥"
        },
        {
          "hu": "Elmenti a titkokat Git-be",
          "en": "Commits secrets to Git",
          "zh": "把密钥提交到 Git"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A fail-fast indítás megelőzi a félig működő éles deployokat.",
        "en": "Fail-fast startup stops broken deployments before they ever receive traffic.",
        "zh": "快速失败机制在接流量前就拦截错误部署。"
      }
    }
  },
  {
    "id": "cs-30",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "ASP.NET Core Endpoint Filters & Auth Guard",
      "en": "Minimal API Endpoint Filters & Auth Guards",
      "zh": "极简 API 端点过滤器与鉴权守卫"
    },
    "summary": {
      "hu": "Újrafelhasználható bemenet-validáció és API-kulcs ellenőrzés végpontok előtt.",
      "en": "Reusable request validation and API-key guards before Minimal API handlers run.",
      "zh": "在极简 API 处理器运行前复用入参校验与密钥鉴权过滤器。"
    },
    "agenticNote": {
      "hu": "Titkos kulcsok összehasonlításához mindig időzítés-biztos `CryptographicOperations.FixedTimeEquals`-t használj!",
      "en": "Compare API keys using `CryptographicOperations.FixedTimeEquals` to prevent timing attacks!",
      "zh": "校验 API 密钥务必使用恒定时间比较 `CryptographicOperations.FixedTimeEquals`，防范计时侧信道攻击！"
    },
    "code": "using System.Security.Cryptography;\nusing System.Text;\n\nstatic bool KeyMatches(string provided, string expected)\n    => CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(provided), Encoding.UTF8.GetBytes(expected));\n\nConsole.WriteLine($\"auth_ok={KeyMatches(\"ngd-key\", \"ngd-key\")}\");",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "crypto",
            "v": "FixedTimeEquals (constant-time)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A sima `==` az első eltérő karakternél kilép, ami timing-attack támadásra ad lehetőséget.",
          "en": "Plain `==` short-circuits on the first mismatch; `FixedTimeEquals` runs in constant time.",
          "zh": "普通 `==` 会在首个不同字符提前返回，而 `FixedTimeEquals` 耗时恒定防侧信道。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "auth_ok",
            "v": "True"
          }
        ],
        "out": [
          "auth_ok=True"
        ],
        "explain": {
          "hu": "Vállalati szintű API és MCP HTTP végpont védelem.",
          "en": "Enterprise-grade auth guard for HTTP APIs and Streamable HTTP MCP endpoints.",
          "zh": "企业级 HTTP API 与 MCP 端点的标准鉴权实践。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "zero_deps",
            "v": "built into .NET BCL"
          }
        ],
        "out": [
          "auth_ok=True"
        ],
        "explain": {
          "hu": "Beépítve a .NET szabványos kriptográfiai könyvtárába.",
          "en": "Ships right inside the .NET Base Class Library.",
          "zh": "原生内置于 .NET 基础类库，零额外依赖。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért használunk `CryptographicOperations.FixedTimeEquals`-t a sima `==` helyett API-kulcs ellenőrzésnél?",
        "en": "Why use `CryptographicOperations.FixedTimeEquals` instead of `==` for API key comparison?",
        "zh": "校验 API 密钥时为何要用 `CryptographicOperations.FixedTimeEquals` 而非 `==`？"
      },
      "opts": [
        {
          "hu": "Állandó időben hasonlít össze, így kivédi az időzítésen alapuló (timing side-channel) támadásokat",
          "en": "Compares in constant time, preventing timing side-channel attacks",
          "zh": "恒定时间比对，有效防范计时侧信道攻击"
        },
        {
          "hu": "Gyorsabb nagy fájlokon",
          "en": "Faster on large video files",
          "zh": "大视频文件更快"
        },
        {
          "hu": "Kis- és nagybetű-érzéketlen",
          "en": "Case-insensitive comparison",
          "zh": "忽略大小写"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `FixedTimeEquals` minden titok- és webhook-aláírás (pl. Stripe) ellenőrzésének alapkövetelménye.",
        "en": "Constant-time comparison is mandatory for API keys and webhook HMAC signatures (like Stripe).",
        "zh": "恒定时间比对是校验 API 密钥与 Stripe 等 Webhook 签名的安全标配。"
      }
    }
  },
  {
    "id": "cs-31",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Biztonságos alfolyamat (`ProcessStartInfo.ArgumentList`)",
      "en": "Safe Subprocesses (`ProcessStartInfo.ArgumentList`)",
      "zh": "安全子进程（`ProcessStartInfo.ArgumentList`）"
    },
    "summary": {
      "hu": "`UseShellExecute = false` és `ArgumentList` a parancs-injekció teljes kizárására.",
      "en": "`UseShellExecute = false` with `ArgumentList` to eliminate command injection completely.",
      "zh": "`UseShellExecute = false` 搭配 `ArgumentList` 彻底消除命令注入。"
    },
    "agenticNote": {
      "hu": "Soha ne rakj össze `Arguments = $\"test {input}\"` stringet — használj `psi.ArgumentList.Add(...)`-ot minden .NET önjavító ágensben!",
      "en": "Never interpolate `psi.Arguments = $\"test {input}\"`—always populate `psi.ArgumentList`!",
      "zh": "切勿字符串拼接 `psi.Arguments`，在 .NET 自愈智能体中一律使用 `psi.ArgumentList.Add`！"
    },
    "code": "using System.Diagnostics;\n\nvar psi = new ProcessStartInfo(\"dotnet\") { UseShellExecute = false, RedirectStandardOutput = true };\npsi.ArgumentList.Add(\"--version\");\nConsole.WriteLine($\"Safe exec: {psi.FileName} {string.Join(' ', psi.ArgumentList)}\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "UseShellExecute",
            "v": "false (no shell)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `UseShellExecute = false` közvetlenül indítja a binárist shell-értelmezés nélkül.",
          "en": "`UseShellExecute = false` spawns the executable directly without a shell.",
          "zh": "`UseShellExecute = false` 直接拉起可执行文件，不经过 Shell 解析。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "ArgumentList",
            "v": "[\"--version\"]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `ArgumentList` automatikusan biztonságosan kódolja az argumentumokat minden OS-en.",
          "en": "`ArgumentList` safely escapes every argument across Windows, macOS, and Linux.",
          "zh": "`ArgumentList` 在三大操作系统上自动安全转义参数。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "timeout",
            "v": "WaitForExitAsync(ct)"
          }
        ],
        "out": [
          "Safe exec: dotnet --version"
        ],
        "explain": {
          "hu": "Élesben mindig `await proc.WaitForExitAsync(ct)` + időkorlát védi a megakadt folyamatok ellen.",
          "en": "In production, guard with `await proc.WaitForExitAsync(ct)` and kill on timeout.",
          "zh": "生产中配合 `await proc.WaitForExitAsync(ct)` 防止子进程无限挂起。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb a `psi.ArgumentList.Add(arg)` a `psi.Arguments = $\"test {arg}\"` sornál?",
        "en": "Why is `psi.ArgumentList.Add(arg)` safer than `psi.Arguments = $\"test {arg}\"`?",
        "zh": "为什么 `psi.ArgumentList.Add(arg)` 比拼接 `psi.Arguments` 更安全？"
      },
      "opts": [
        {
          "hu": "Minden elemet külön argumentumként ad át, kizárva az idézőjel- és parancs-injekciót",
          "en": "Passes each entry as an isolated argv element, preventing quote-breaking and argument injection",
          "zh": "每个元素作为独立 argv 传递，彻底杜绝引号逃逸与参数注入"
        },
        {
          "hu": "Gyorsabban fordítja a C#-ot",
          "en": "Compiles C# faster",
          "zh": "编译 C# 更快"
        },
        {
          "hu": "Csak 1 argumentumot fogad el",
          "en": "Accepts only 1 argument",
          "zh": "仅支持 1 个参数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `UseShellExecute = false` + `ArgumentList` + `WaitForExitAsync(ct)` a .NET biztonságos process-indítási szabványa.",
        "en": "`UseShellExecute = false` + `ArgumentList` + `WaitForExitAsync(ct)` is the .NET safety triad.",
        "zh": "`UseShellExecute = false` + `ArgumentList` + `WaitForExitAsync(ct)` 是 .NET 安全进程调用三件套。"
      }
    }
  },
  {
    "id": "cs-32",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Háttérszolgáltatások (`BackgroundService`) & Graceful Shutdown",
      "en": "`BackgroundService` & Graceful Shutdown",
      "zh": "`BackgroundService` 后台服务与优雅停机"
    },
    "summary": {
      "hu": "Hosszú futású ágens-munkások `stoppingToken`-nel és tiszta leállással.",
      "en": "Long-running hosted agent workers honoring `stoppingToken` for zero-drop shutdown.",
      "zh": "监听 `stoppingToken` 的托管后台智能体工作器，实现零丢失优雅停机。"
    },
    "agenticNote": {
      "hu": "A .NET `BackgroundService` automatikusan összeköti a Kubernetes SIGTERM jelzést a `stoppingToken`-nel!",
      "en": ".NET `BackgroundService` automatically wires Kubernetes `SIGTERM` into `stoppingToken`!",
      "zh": ".NET `BackgroundService` 自动将 Kubernetes `SIGTERM` 信号绑定到 `stoppingToken`！"
    },
    "code": "static async Task RunWorkerAsync(CancellationToken stoppingToken)\n{\n    int tick = 0;\n    while (!stoppingToken.IsCancellationRequested && tick < 2)\n    {\n        Console.WriteLine($\"worker tick {++tick}\");\n        await Task.Delay(5, stoppingToken);\n    }\n}\n\nawait RunWorkerAsync(CancellationToken.None);",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "loop",
            "v": "polls stoppingToken"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A háttérmunkás minden ciklusban figyeli a `stoppingToken`-t.",
          "en": "The worker checks `stoppingToken` on every iteration.",
          "zh": "后台工作器在每轮循环监听 `stoppingToken`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "delay",
            "v": "interruptible via token"
          }
        ],
        "out": [
          "worker tick 1",
          "worker tick 2"
        ],
        "explain": {
          "hu": "Leállításkor a `Task.Delay` azonnal `OperationCanceledException`-nel felébred — elkapva tisztán kilép.",
          "en": "On shutdown, `Task.Delay` wakes immediately so the worker drains cleanly.",
          "zh": "收到停机信号时 `Task.Delay` 立刻唤醒并安全退出。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "lifecycle",
            "v": "IHostedService ready"
          }
        ],
        "out": [
          "worker tick 1",
          "worker tick 2"
        ],
        "explain": {
          "hu": "Ideális ütemezett repo-auditor és webhook-feldolgozó ágensekhez.",
          "en": "Ideal for scheduled repo auditors and queue-driven agent workers.",
          "zh": "非常适合定时仓库审计与队列驱动型智能体。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik ASP.NET Core-ban, amikor a konténer `SIGTERM` jelet kap egy `BackgroundService`-ben?",
        "en": "What happens in ASP.NET Core when a container receives `SIGTERM` while running a `BackgroundService`?",
        "zh": "当运行 `BackgroundService` 的容器收到 `SIGTERM` 信号时，ASP.NET Core 会做什么？"
      },
      "opts": [
        {
          "hu": "A host lemondja a `stoppingToken`-t és megvárja a futó munka tiszta befejezését a shutdown timeouton belül",
          "en": "The host cancels `stoppingToken` and waits up to the shutdown timeout for graceful completion",
          "zh": "宿主取消 `stoppingToken` 并等待后台任务在停机宽限期内优雅收尾"
        },
        {
          "hu": "Azonnal áramtalanítja a szervert",
          "en": "Kills the process with zero notice",
          "zh": "无通知直接强杀进程"
        },
        {
          "hu": "Figyelmen kívül hagyja a jelet",
          "en": "Ignores `SIGTERM`",
          "zh": "忽略 `SIGTERM`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kooperatív `stoppingToken` biztosítja a nulla adatvesztéses konténer-frissítéseket.",
        "en": "Cooperative `stoppingToken` enables zero-data-loss rolling updates.",
        "zh": "协作式 `stoppingToken` 保障容器滚动更新零数据丢失。"
      }
    }
  },
  {
    "id": "cs-33",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Regex teljesítmény: `[GeneratedRegex]` fordítási időben",
      "en": "Compile-Time `[GeneratedRegex]` Source Gen",
      "zh": "编译期源码生成正则 `[GeneratedRegex]`"
    },
    "summary": {
      "hu": "Zero-startup-cost, ReDoS-védett reguláris kifejezések `matchTimeout` korláttal.",
      "en": "Zero-startup-cost source-generated regexes with explicit ReDoS timeout guards.",
      "zh": "零启动解析开销的源码生成正则，叠加超时防 ReDoS 攻击。"
    },
    "agenticNote": {
      "hu": "Mindig adj meg `matchTimeoutMilliseconds` értéket külső vagy LLM szövegen futó Regexeknél a ReDoS fagyás ellen!",
      "en": "Always set `matchTimeoutMilliseconds` on regexes scanning LLM/user text to prevent ReDoS hangs!",
      "zh": "对扫描外部或 LLM 文本的正则务必配置 `matchTimeoutMilliseconds`，防范 ReDoS 卡死！"
    },
    "code": "using System.Text.RegularExpressions;\n\nvar rx = new Regex(@\"^\\w+:\\s*-?\\d+C$\", RegexOptions.None, TimeSpan.FromMilliseconds(100));\nConsole.WriteLine($\"valid={rx.IsMatch(\"Park: -2C\")} bad={rx.IsMatch(\"Park: drop table\")}\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "timeout",
            "v": "100ms ReDoS guard"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 100ms-os időkorlát megakadályozza a katasztrofális visszalépés (ReDoS) támadásokat.",
          "en": "A 100ms match timeout defeats catastrophic backtracking (ReDoS).",
          "zh": "100ms 匹配超时彻底防范灾难性回溯攻击。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "match",
            "v": "True / False"
          }
        ],
        "out": [
          "valid=True bad=False"
        ],
        "explain": {
          "hu": "Osztályon belül `[GeneratedRegex(..., matchTimeoutMilliseconds: 100)]` C# kóddá fordítja a mintát!",
          "en": "Inside a partial class, `[GeneratedRegex]` emits optimized C# state-machine code at build time!",
          "zh": "在分部类中使用 `[GeneratedRegex]` 会在编译期直接生成高性能 C# 状态机！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "AOT",
            "v": "100% Native AOT compatible"
          }
        ],
        "out": [
          "valid=True bad=False"
        ],
        "explain": {
          "hu": "Gyors indítás és nulla futásidejű minta-fordítás.",
          "en": "Zero runtime regex compilation overhead and full Native AOT compatibility.",
          "zh": "零运行时正则编译开销，完全兼容 Native AOT。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes mindig időkorlátot (`TimeSpan` / `matchTimeoutMilliseconds`) adni .NET Regexekhez?",
        "en": "Why should you always configure a match timeout on .NET Regexes handling untrusted input?",
        "zh": "处理不可信输入时为何必须为 .NET 正则设置匹配超时？"
      },
      "opts": [
        {
          "hu": "Véd a katasztrofális visszalépés (ReDoS) miatti CPU-kimerülés ellen",
          "en": "Prevents CPU exhaustion from catastrophic backtracking (ReDoS) inputs",
          "zh": "防止恶意输入触发灾难性回溯（ReDoS）耗尽 CPU"
        },
        {
          "hu": "Csak így támogatja a számokat",
          "en": "Required for digits",
          "zh": "匹配数字必须配置"
        },
        {
          "hu": "Kikapcsolja a kis/nagybetűt",
          "en": "Enables case insensitivity",
          "zh": "忽略大小写"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `RegexOptions.NonBacktracking` + timeout páros 100%-osan kizárja a ReDoS sebezhetőséget.",
        "en": "Combining `RegexOptions.NonBacktracking` or timeouts eliminates ReDoS completely.",
        "zh": "结合 `NonBacktracking` 或超时限制可彻底根除 ReDoS 漏洞。"
      }
    }
  },
  {
    "id": "cs-34",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`HybridCache` (.NET 9) — L1 memória + L2 elosztott cache",
      "en": ".NET 9 `HybridCache`: Stampede-Proof Caching",
      "zh": ".NET 9 `HybridCache`：防缓存击穿双层缓存"
    },
    "summary": {
      "hu": "Beépített cache-stampede védelem: 100 egyidejű kérésből csak 1 futtatja az drága LLM/DB hívást!",
      "en": "Built-in cache-stampede protection so 100 concurrent misses run the upstream factory only once!",
      "zh": "内置防缓存击穿：100 个并发未命中请求仅执行 1 次昂贵的 LLM/数据库回源！"
    },
    "agenticNote": {
      "hu": "LLM összefoglalók és embeddingek gyorsítótárazásához a .NET 9 `HybridCache` drasztikusan csökkenti az API számlát!",
      "en": "Caching embeddings and deterministic summaries with .NET 9 `HybridCache` slashes LLM API bills!",
      "zh": "用 .NET 9 `HybridCache` 缓存向量与确定性摘要，显著降低大模型 API 费用！"
    },
    "code": "using System.Collections.Concurrent;\n\nvar cache = new ConcurrentDictionary<string, string>();\nstring v = cache.GetOrAdd(\"budapest:summary\", _ => \"Cold snap -2C\");\nConsole.WriteLine($\"Cached: {v} (entries={cache.Count})\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "L1 cache",
            "v": "thread-safe lookup"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyszerű esetekben `ConcurrentDictionary`, élesben `.NET 9 HybridCache.GetOrCreateAsync` véd stampede ellen!",
          "en": "In production, .NET 9 `HybridCache.GetOrCreateAsync` coalesces concurrent misses automatically!",
          "zh": "生产环境使用 .NET 9 `HybridCache.GetOrCreateAsync` 自动合并并发回源请求！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "hit",
            "v": "\"Cold snap -2C\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az ismételt kérések 0 ms alatt, LLM token költés nélkül válaszolnak.",
          "en": "Repeat lookups return in sub-millisecond time with zero LLM tokens spent.",
          "zh": "重复查询亚毫秒返回，零模型 token 支出。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "entries",
            "v": "1"
          }
        ],
        "out": [
          "Cached: Cold snap -2C (entries=1)"
        ],
        "explain": {
          "hu": "Kétszintű (L1 memória + L2 Redis) gyorsítótár egyetlen egységes API mögött.",
          "en": "Unified L1 in-memory + L2 Redis caching behind one clean API.",
          "zh": "统一 API 透明封装 L1 内存与 L2 Redis 分布式缓存。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen klasszikus elosztott problémát old meg alapból a .NET 9 `HybridCache`?",
        "en": "What classic distributed-systems problem does .NET 9 `HybridCache` solve out of the box?",
        "zh": ".NET 9 新增的 `HybridCache` 开箱即解决什么经典分布式问题？"
      },
      "opts": [
        {
          "hu": "Cache stampede (egyszerre lejáró kulcsnál csak 1 kérés hívja meg a háttér-forrást, a többi megvárja)",
          "en": "Cache stampede: deduplicates concurrent misses so only one factory call runs per key",
          "zh": "缓存击穿（合并同一键的并发未命中，仅执行一次回源加载）"
        },
        {
          "hu": "CSS betűtípusok betöltése",
          "en": "CSS font loading",
          "zh": "CSS 字体加载"
        },
        {
          "hu": "Git merge konfliktusok",
          "en": "Git merge conflicts",
          "zh": "Git 合并冲突"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Különösen értékes drága LLM- és vektor-lekérdezéseknél nagy párhuzamosság alatt.",
        "en": "Especially valuable when caching expensive LLM or database calls under burst load.",
        "zh": "在突发高并发下缓存昂贵的 LLM 或数据库查询时价值巨大。"
      }
    }
  },
  {
    "id": "cs-35",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "OpenTelemetry `ActivitySource` nyomkövetés",
      "en": "OpenTelemetry Tracing (`ActivitySource`)",
      "zh": "原生 OpenTelemetry 链路追踪 (`ActivitySource`)"
    },
    "summary": {
      "hu": "Beépített W3C elosztott nyomkövetés (.NET BCL) nulla külső SDK függőséggel a könyvtárkódban.",
      "en": "Native W3C distributed tracing built right into `System.Diagnostics.ActivitySource`.",
      "zh": "原生内置于 `System.Diagnostics.ActivitySource` 的 W3C 分布式链路追踪。"
    },
    "agenticNote": {
      "hu": "Minden ágens-lépést és MCP tool-hívást csomagolj `using var act = Source.StartActivity(\"tool.weather\")`-ba — .NET Aspire azonnal kirajzolja!",
      "en": "Wrap every agent turn and MCP tool call in `ActivitySource.StartActivity` for instant .NET Aspire traces!",
      "zh": "将每轮智能体推理与 MCP 工具包裹在 `StartActivity` 中，在 .NET Aspire 中一键可视全链路！"
    },
    "code": "using System.Diagnostics;\n\nusing var source = new ActivitySource(\"NGD.Agent\");\nusing var act = source.StartActivity(\"tool.weather\");\nact?.SetTag(\"station\", \"Park\");\nConsole.WriteLine($\"Tracing instrumented via {source.Name}\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "ActivitySource",
            "v": "NGD.Agent"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha nincs feliratkozott OpenTelemetry listener, a `StartActivity` `null`-t ad vissza — 0 allokáció!",
          "en": "When no OTel listener is attached, `StartActivity` returns `null` with zero allocations!",
          "zh": "未挂载监听采样器时 `StartActivity` 返回 `null`，零开销！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "tag",
            "v": "station=Park"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `?.SetTag` null-biztosan csatolja az egyedi attribútumokat a spanhez.",
          "en": "`?.SetTag` null-safely attaches structured attributes to the span.",
          "zh": "`?.SetTag` 空安全地附加自定义追踪标签。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "Aspire",
            "v": "OTLP dashboard ready"
          }
        ],
        "out": [
          "Tracing instrumented via NGD.Agent"
        ],
        "explain": {
          "hu": "A .NET Aspire Dashboard valós időben mutatja a teljes többágenses fát!",
          "en": ".NET Aspire Dashboard visualizes the entire multi-agent trace waterfall live!",
          "zh": ".NET Aspire 面板可实时可视化多智能体调用瀑布图！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért null-feltételes (`act?.SetTag(...)`) a hívás `ActivitySource.StartActivity(...)` után?",
        "en": "Why use null-conditional `act?.SetTag(...)` after `ActivitySource.StartActivity(...)`?",
        "zh": "为什么在 `ActivitySource.StartActivity(...)` 后要用空条件调用 `act?.SetTag(...)`？"
      },
      "opts": [
        {
          "hu": "Ha nincs aktív figyelő vagy nem mintavételezett a kérés, `StartActivity` `null`-t ad vissza nulla költséggel",
          "en": "When no listener is active or the trace isn't sampled, `StartActivity` returns `null` for zero overhead",
          "zh": "当无监听器或未命中采样时返回 `null` 以实现零性能开销"
        },
        {
          "hu": "Mert a `SetTag` mindig `null`-t vár",
          "en": "Because `SetTag` expects null",
          "zh": "因为 `SetTag` 需要 null"
        },
        {
          "hu": "Csak C# 13-ban kötelező",
          "en": "C# 13 only",
          "zh": "仅 C# 13 要求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A mintavételezés nélküli null-visszatérés teszi rendkívül gyorssá a beépített .NET telemetriát.",
        "en": "Returning `null` when unsampled keeps built-in .NET instrumentation virtually free.",
        "zh": "未采样时返回 `null` 让内置遥测埋点几乎零成本。"
      }
    }
  },
  {
    "id": "cs-36",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Idempotens retry + jitter backoff C#-ban",
      "en": "Cancellable Exponential Backoff with Jitter",
      "zh": "可取消的指数退避与抖动重试"
    },
    "summary": {
      "hu": "Polly-stílusú visszalépési görbe `Random.Shared` szálbiztos jitterrel.",
      "en": "Clean backoff delays with thread-safe `Random.Shared` jitter and cancellation.",
      "zh": "基于线程安全 `Random.Shared` 抖动的可取消指数退避。"
    },
    "agenticNote": {
      "hu": "Használd a szálbiztos `Random.Shared`-et (sose globális `new Random()`-ot!) párhuzamos ágens-retry jitterhez.",
      "en": "Always use thread-safe `Random.Shared` (never a shared `new Random()`) for retry jitter!",
      "zh": "并发重试抖动务必使用线程安全的 `Random.Shared`，绝不共享普通 `new Random()`！"
    },
    "code": "static TimeSpan Backoff(int attempt)\n{\n    double ms = Math.Min(8000, 500 * Math.Pow(2, attempt)) + Random.Shared.Next(0, 250);\n    return TimeSpan.FromMilliseconds(Math.Round(ms));\n}\n\nfor (int i = 0; i < 3; i++) Console.WriteLine($\"attempt {i}: {Backoff(i).TotalMilliseconds}ms\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "jitter",
            "v": "Random.Shared (thread-safe)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Random.Shared` (.NET 6+) lock-mentesen szálbiztos minden szálon.",
          "en": "`Random.Shared` is lock-free and thread-safe across every concurrent worker.",
          "zh": "`Random.Shared` 原生线程安全，跨协程无锁调用。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "delays",
            "v": "~500ms -> ~1000ms -> ~2000ms"
          }
        ],
        "out": [
          "attempt 0: 618ms",
          "attempt 1: 1122ms",
          "attempt 2: 2094ms"
        ],
        "explain": {
          "hu": "Várakozáskor mindig `await Task.Delay(delay, ct)`-t használj!",
          "en": "Always sleep via `await Task.Delay(delay, ct)` so cancellation stays instant!",
          "zh": "等待时务必传 `ct` 给 `await Task.Delay(delay, ct)`！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "cap",
            "v": "max 8s"
          }
        ],
        "out": [
          "attempt 0: 618ms",
          "attempt 1: 1122ms",
          "attempt 2: 2094ms"
        ],
        "explain": {
          "hu": "Korlátozott növekedés és elosztott terhelés.",
          "en": "Bounded backoff that avoids thundering-herd retries.",
          "zh": "有界退避避免惊群效应。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért ajánlott `Random.Shared` használata több szálon futó .NET 9 kódban?",
        "en": "Why should concurrent .NET 9 code use `Random.Shared` instead of a static `new Random()`?",
        "zh": "为什么高并发 .NET 9 代码必须使用 `Random.Shared` 而非静态 `new Random()`？"
      },
      "opts": [
        {
          "hu": "A hagyományos `Random` nem szálbiztos (párhuzamosan 0-kat kezd adni), míg `Random.Shared` szálbiztos és gyors",
          "en": "`Random` is not thread-safe (corrupting state to return zeros), whereas `Random.Shared` is thread-safe",
          "zh": "普通 `Random` 非线程安全（并发下会损坏状态并持续返回 0），而 `Random.Shared` 原生线程安全"
        },
        {
          "hu": "Mert a `new Random()` nem működik Linuxon",
          "en": "`new Random()` fails on Linux",
          "zh": "`new Random()` 不支持 Linux"
        },
        {
          "hu": "Kriptográfiai kulcsokat generál",
          "en": "Generates crypto keys",
          "zh": "用于生成加密密钥"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Jitterhez `Random.Shared`, kriptográfiai tokenekhez pedig `RandomNumberGenerator` való!",
        "en": "Use `Random.Shared` for jitter/simulation and `RandomNumberGenerator` for security tokens!",
        "zh": "抖动与模拟用 `Random.Shared`，安全令牌与密钥用 `RandomNumberGenerator`！"
      }
    }
  },
  {
    "id": "cs-37",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "`Microsoft.Extensions.AI` (`IChatClient`) egységes LLM réteg",
      "en": "`Microsoft.Extensions.AI` (`IChatClient`) Abstraction",
      "zh": "`Microsoft.Extensions.AI` (`IChatClient`) 统一模型抽象"
    },
    "summary": {
      "hu": "Egyetlen szabványos .NET 9 interfész OpenAI, Anthropic, Gemini és lokális Ollama/LM Studio mögé!",
      "en": "One standard .NET 9 `IChatClient` interface swapping OpenAI, Claude, Gemini, or local Ollama cleanly!",
      "zh": "一个标准 .NET 9 `IChatClient` 接口无缝切换 OpenAI、Claude、Gemini 与本地 Ollama！"
    },
    "agenticNote": {
      "hu": "Az `IChatClient` middleware-lánccal (`.UseFunctionInvocation().UseOpenTelemetry()`) 2 sorban ad tool-callingot és telemetriát!",
      "en": "`IChatClient` builder pipelines add `.UseFunctionInvocation().UseOpenTelemetry()` in 2 lines!",
      "zh": "`IChatClient` 管道两行代码即可叠加自动工具调用与 OpenTelemetry 追踪！"
    },
    "code": "public sealed record ChatMessageDto(string Role, string Text);\npublic sealed record ChatOptionsDto(string Model, int MaxOutputTokens);\n\nvar opts = new ChatOptionsDto(\"claude-sonnet-4\", 512);\nvar prompt = new ChatMessageDto(\"user\", \"Audit Program.cs for null bugs\");\nConsole.WriteLine($\"IChatClient -> {opts.Model} (max={opts.MaxOutputTokens}): {prompt.Text}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "abstraction",
            "v": "IChatClient (provider-agnostic)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szolgáltató-független interfész lehetővé teszi az azonnali váltást felhő és lokális modell között.",
          "en": "Provider-agnostic DI lets you switch cloud and local models with zero business-logic edits.",
          "zh": "厂商无关的接口让你零代码改动在云端与本地模型间自由切换。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "budget",
            "v": "MaxOutputTokens = 512"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Explicit kimeneti token-korlát minden hívásnál.",
          "en": "Explicit output token budget per invocation.",
          "zh": "每次请求显式设置输出 token 上限。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "ready",
            "v": "OpenTelemetry + DI wired"
          }
        ],
        "out": [
          "IChatClient -> claude-sonnet-4 (max=512): Audit Program.cs for null bugs"
        ],
        "explain": {
          "hu": "Ugyanez a minta hajtja a Semantic Kernel és a .NET AI ökoszisztémát.",
          "en": "Powers both Semantic Kernel and standalone .NET 9 AI services.",
          "zh": "同时驱动 Semantic Kernel 与独立 .NET 9 AI 服务。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a `Microsoft.Extensions.AI` `IChatClient` interfész legnagyobb előnye .NET projektekben?",
        "en": "What is the biggest advantage of `Microsoft.Extensions.AI`'s `IChatClient` interface?",
        "zh": "`Microsoft.Extensions.AI` 中 `IChatClient` 接口的最大优势是什么？"
      },
      "opts": [
        {
          "hu": "Szolgáltató-független DI, beépített middleware-lánc (caching, OTel, tool-calling) és egyszerű mockolhatóság",
          "en": "Provider-agnostic DI, composable middleware (caching, OTel, function invocation), and easy unit mocking",
          "zh": "厂商解耦的 DI、可组合中间件（缓存/追踪/工具调用）以及极易单元测试"
        },
        {
          "hu": "Kizárólag egyetlen felhővel működik",
          "en": "Locks you to one vendor",
          "zh": "锁定单一云厂商"
        },
        {
          "hu": "Kikapcsolja az `async`-ot",
          "en": "Disables async",
          "zh": "禁用异步"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ugyanaz a jól bevált `ILogger`/`HttpClient` middleware-tervezési minta, kifejezetten AI-hoz!",
        "en": "Brings the proven .NET `ILogger`/`HttpClient` middleware model straight to AI engineering!",
        "zh": "将 .NET 久经考验的中间件设计模式原汁原味带入 AI 工程！"
      }
    }
  },
  {
    "id": "cs-38",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Semantic Kernel Pluginok & Strukturált JSON kimenetek",
      "en": "Semantic Kernel `[KernelFunction]` & Typed Outputs",
      "zh": "Semantic Kernel `[KernelFunction]` 与结构化输出"
    },
    "summary": {
      "hu": "C# metódusok automatikus LLM-eszközzé alakítása `[KernelFunction]` + `[Description]` attribútumokkal.",
      "en": "Turn C# methods into strongly typed LLM tools with `[KernelFunction]` and `[Description]`.",
      "zh": "用 `[KernelFunction]` 与 `[Description]` 将强类型 C# 方法一键注册为大模型工具。"
    },
    "agenticNote": {
      "hu": "A tiszta `[Description]` paraméterleírások drámaian javítják az LLM eszközválasztási pontosságát!",
      "en": "Clear `[Description]` annotations on tool parameters dramatically boost LLM tool-calling accuracy!",
      "zh": "清晰的参数 `[Description]` 描述可显著提升大模型调用工具的准确率！"
    },
    "code": "using System.ComponentModel;\nusing System.Text.Json;\n\npublic sealed record AuditOutput(string File, string Severity, string Fix);\n\n[Description(\"Return severity report\")]\nstatic AuditOutput ParseReport(string json)\n    => JsonSerializer.Deserialize<AuditOutput>(json) ?? throw new InvalidOperationException(\"null report\");\n\nvar rep = ParseReport(\"\"\"{\"File\":\"Weather.cs\",\"Severity\":\"high\",\"Fix\":\"Check is int t\"}\"\"\");\nConsole.WriteLine($\"{rep.Severity}: {rep.Fix}\");",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "metadata",
            "v": "[Description] -> JSON Schema"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Semantic Kernel és a `AIFunctionFactory.Create` ebből generálja az automatikus tool-sémát.",
          "en": "Semantic Kernel and `AIFunctionFactory.Create` turn these attributes directly into JSON Schema.",
          "zh": "Semantic Kernel 与 `AIFunctionFactory.Create` 直接据此生成 JSON Schema。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "guard",
            "v": "null-checked deserialization"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `?? throw` biztosítja, hogy sose csússzon át `null` jelentés.",
          "en": "`?? throw` guarantees a non-null typed `AuditOutput`.",
          "zh": "`?? throw` 确保反序列化结果绝不为 `null`。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "Severity",
            "v": "\"high\""
          }
        ],
        "out": [
          "high: Check is int t"
        ],
        "explain": {
          "hu": "100%-ban típusos adatfolyam a modell válaszától a C# üzleti logikáig.",
          "en": "End-to-end strong typing from LLM response to C# business logic.",
          "zh": "从大模型响应到 C# 业务逻辑全程强类型保障。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan teszel elérhetővé egy C# metódust Semantic Kernel plugin eszközként?",
        "en": "How do you expose a C# method as an LLM-callable Semantic Kernel plugin tool?",
        "zh": "如何将 C# 方法暴露为 Semantic Kernel 可调用的插件工具？"
      },
      "opts": [
        {
          "hu": "`[KernelFunction]` és `[Description(\"...\")]` attribútumokkal",
          "en": "Annotate it with `[KernelFunction]` and `[Description(\"...\")]`",
          "zh": "使用 `[KernelFunction]` 与 `[Description(\"...\")]` 特性标注"
        },
        {
          "hu": "A metódus nevét csupa nagybetűvel írod",
          "en": "Write the method name in ALL CAPS",
          "zh": "方法名全部大写"
        },
        {
          "hu": "Kommentbe írod a kódot",
          "en": "Put the code in comments",
          "zh": "把代码写进注释"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Kernel automatikusan kinyeri a paraméter-típusokat és leírásokat az attribútumokból.",
        "en": "The Kernel inspects method signatures and descriptions to build strict tool schemas.",
        "zh": "Kernel 自动提取方法签名与描述以构建严格工具模式。"
      }
    }
  },
  {
    "id": "cs-39",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Valós idejű LLM streaming ASP.NET Core SSE-vel",
      "en": "Real-Time LLM Streaming via ASP.NET Core SSE",
      "zh": "ASP.NET Core SSE 实时流式推送大模型 Token"
    },
    "summary": {
      "hu": "`IAsyncEnumerable<string>` → `text/event-stream` (`FlushAsync(ct)`) alacsony késleltetéssel.",
      "en": "Stream `IAsyncEnumerable<string>` over `text/event-stream` with `FlushAsync(ct)`.",
      "zh": "将 `IAsyncEnumerable<string>` 经 `text/event-stream` 搭配 `FlushAsync(ct)` 低延迟推送前端。"
    },
    "agenticNote": {
      "hu": "A `HttpContext.RequestAborted` token átadása az LLM streamnek azonnal leállítja a token-költést, ha a felhasználó bezárja a lapot!",
      "en": "Passing `HttpContext.RequestAborted` cancels upstream LLM token generation the moment a user closes their tab!",
      "zh": "将 `HttpContext.RequestAborted` 传入模型流，用户关闭网页瞬间即可停止上游计费！"
    },
    "code": "static string FormatSse(string ev, string data) => $\"event: {ev}\\ndata: {data}\\n\\n\";\n\nstring frame = FormatSse(\"token\", \"\"\"{\"delta\":\"hello\"}\"\"\");\nConsole.WriteLine(frame.Trim());",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "protocol",
            "v": "SSE (event + data + blank line)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden SSE üzenetet dupla sortörés zár le, és `await Response.Body.FlushAsync(ct)` küldi ki azonnal.",
          "en": "Each SSE frame ends with `\\n\\n` and flushes immediately with `FlushAsync(ct)`.",
          "zh": "每条 SSE 帧以双换行结束，并通过 `FlushAsync(ct)` 立即发送。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "delta",
            "v": "\"hello\""
          }
        ],
        "out": [
          "event: token\ndata: {\"delta\":\"hello\"}"
        ],
        "explain": {
          "hu": "A .NET 9 `TypedResults.ServerSentEvents` (vagy közvetlen író) tisztán továbbítja a kereteket.",
          "en": "Streams token deltas cleanly to web or Blazor clients with minimal latency.",
          "zh": "以极低延迟将增量 token 推送至 Web 或 Blazor 前端。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "cancel",
            "v": "HttpContext.RequestAborted"
          }
        ],
        "out": [
          "event: token\ndata: {\"delta\":\"hello\"}"
        ],
        "explain": {
          "hu": "Kliens bontásakor az egész aszinkron lánc leáll.",
          "en": "Client disconnect propagates cancellation down the entire async stack.",
          "zh": "客户端断开时整条异步调用链即时取消。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik `CancellationToken`-t add át az LLM stream hívásnak egy ASP.NET Core végpontban?",
        "en": "Which `CancellationToken` should an ASP.NET Core streaming endpoint pass to the upstream LLM?",
        "zh": "ASP.NET Core 流式接口应向大模型上游传递哪个 `CancellationToken`？"
      },
      "opts": [
        {
          "hu": "`HttpContext.RequestAborted` (vagy handler `CancellationToken ct` paraméter)",
          "en": "`HttpContext.RequestAborted` (bound automatically as handler `CancellationToken ct`)",
          "zh": "`HttpContext.RequestAborted`（即处理器自动绑定的 `CancellationToken ct`）"
        },
        {
          "hu": "`CancellationToken.None` mindig",
          "en": "Always `CancellationToken.None`",
          "zh": "永远传 `CancellationToken.None`"
        },
        {
          "hu": "Egy `null` referencia",
          "en": "A `null` reference",
          "zh": "传 `null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a megszakított HTTP kérések nem égetnek tovább drága LLM tokeneket a háttérben.",
        "en": "Prevents abandoned HTTP connections from burning upstream LLM tokens.",
        "zh": "防止已断开的 HTTP 连接在后台继续消耗昂贵 token。"
      }
    }
  },
  {
    "id": "cs-40",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 1: Állomások tömbje és szeletelés (`..2`)",
      "en": "Weather 1: Station Arrays & Range Slicing (`..2`)",
      "zh": "气象实战 1：站点数组与范围切片 (`..2`)"
    },
    "summary": {
      "hu": "A Weather Report záróprojekt indítása C# range operátorokkal (`stations[..2]`).",
      "en": "Launching the Weather Report capstone with C# collection expressions and `..` ranges.",
      "zh": "用 C# 集合表达式与范围切片开启气象报告综合项目。"
    },
    "agenticNote": {
      "hu": "A `ReadOnlySpan<string>` szeletelése (`stations.AsSpan()[..2]`) 0 bájt heap-allokációval készül!",
      "en": "Slicing `stations.AsSpan()[..2]` allocates 0 bytes on the heap!",
      "zh": "对 `stations.AsSpan()[..2]` 切片可做到零字节堆分配！"
    },
    "code": "string[] stations = [\"Hill\", \"Park\", \"Lake\"];\nvar firstTwo = stations[..2];\nConsole.WriteLine($\"all={stations.Length} subset={string.Join(\", \", firstTwo)}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "stations",
            "v": "[\"Hill\", \"Park\", \"Lake\"]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "C# 12+ kollekció-kifejezés tisztán hozza létre az állomáslistát.",
          "en": "C# collection expression initializes the roster concisely.",
          "zh": "集合表达式简洁初始化站点清单。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "range",
            "v": "[..2] -> Hill, Park"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `..2` tartomány az első 2 elemet jelöli ki (és `^1` az utolsót).",
          "en": "`..2` slices the first 2 items cleanly (and `^1` indexes from the end).",
          "zh": "`..2` 切出前两个元素（`^1` 表示倒数第一个）。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "out",
            "v": "all=3 subset=Hill, Park"
          }
        ],
        "out": [
          "all=3 subset=Hill, Park"
        ],
        "explain": {
          "hu": "Készen áll a típusos `Station` rekord hozzáadása.",
          "en": "Ready to model typed `Station` records next.",
          "zh": "准备就绪，下一步构建强类型站点记录。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelöl a `stations[^1]` indexelés C#-ban?",
        "en": "What does `stations[^1]` index in C#?",
        "zh": "C# 中的 `stations[^1]` 访问哪个元素？"
      },
      "opts": [
        {
          "hu": "Az utolsó elemet (`stations[stations.Length - 1]`)",
          "en": "The last element (`stations[stations.Length - 1]`)",
          "zh": "最后一个元素（`stations[stations.Length - 1]`）"
        },
        {
          "hu": "Az első elemet",
          "en": "The first element",
          "zh": "第一个元素"
        },
        {
          "hu": "Bitműveletet (XOR)",
          "en": "Bitwise XOR",
          "zh": "按位异或"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `^` index-from-end operátor olvashatóbbá teszi a végső elemek elérését.",
        "en": "The `^` index-from-end operator eliminates error-prone `Length - 1` math.",
        "zh": "倒数索引运算符 `^` 告别易错的 `Length - 1` 计算。"
      }
    }
  },
  {
    "id": "cs-41",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 2: Rekord-kicsomagolás (`foreach (var (name, temp)`) ",
      "en": "Weather 2: Positional Record Deconstruction",
      "zh": "气象实战 2：位置记录解构遍历"
    },
    "summary": {
      "hu": "Automatikus `Deconstruct` C# `record`-okon tiszta ciklusokhoz.",
      "en": "Auto-generated `Deconstruct` on positional records for ultra-clean loops.",
      "zh": "利用位置 `record` 自动生成的解构方法写出清爽循环。"
    },
    "agenticNote": {
      "hu": "A pozíciós `record` automatikusan biztosítja a `(name, temp)` kicsomagolást kézi kód nélkül.",
      "en": "Positional records generate `Deconstruct` automatically with zero boilerplate.",
      "zh": "位置 `record` 零样板代码自动生成 `Deconstruct`。"
    },
    "code": "public sealed record Reading(string Name, int Temp);\nReading[] batch = [new(\"Hill\", -7), new(\"Park\", -2)];\nforeach (var (name, temp) in batch)\n    Console.WriteLine($\"{name} -> {temp}C\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "Deconstruct",
            "v": "compiler-generated"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `record` konstruktor paraméterei sorrendben kicsomagolhatók.",
          "en": "Positional record fields deconstruct in declaration order.",
          "zh": "位置记录字段按声明顺序直接解构。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "item 1",
            "v": "Hill -> -7C"
          }
        ],
        "out": [
          "Hill -> -7C"
        ],
        "explain": {
          "hu": "Tiszta, kifejező ciklusváltozók.",
          "en": "Clean, expressive loop variables.",
          "zh": "语义清晰的循环解构变量。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "item 2",
            "v": "Park -> -2C"
          }
        ],
        "out": [
          "Hill -> -7C",
          "Park -> -2C"
        ],
        "explain": {
          "hu": "Mindkét fagyos mérés tisztán megjelenik.",
          "en": "Both cold readings print cleanly.",
          "zh": "两条低温读数完整输出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért működik automatikusan a `var (name, temp) = reading;` egy `record Reading(string Name, int Temp)` esetén?",
        "en": "Why does `var (name, temp) = reading;` work automatically on `record Reading(string Name, int Temp)`?",
        "zh": "为什么对 `record Reading(string Name, int Temp)` 可直接写 `var (name, temp) = reading;`？"
      },
      "opts": [
        {
          "hu": "A C# fordító automatikusan legenerálja a `Deconstruct` metódust pozíciós rekordokhoz",
          "en": "The C# compiler synthesizes `Deconstruct(out string, out int)` automatically for positional records",
          "zh": "C# 编译器为位置记录自动合成 `Deconstruct` 方法"
        },
        {
          "hu": "Mert a rekord egy `Dictionary`",
          "en": "Because a record is a `Dictionary`",
          "zh": "因为 record 本质是字典"
        },
        {
          "hu": "Csak 2 mezőnél működik",
          "en": "Only works for 2 fields",
          "zh": "仅支持 2 个字段"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tetszőleges számú mezővel működik, és mintaillesztésben (`r is (\"Hill\", <= 0)`) is használható!",
        "en": "Works with any arity and pairs seamlessly with positional patterns like `r is (\"Hill\", <= 0)`!",
        "zh": "支持任意数量字段，并可与位置模式匹配无缝联动！"
      }
    }
  },
  {
    "id": "cs-42",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 3: `int?` (`null`) vs valódi `0°C` mintaillesztéssel",
      "en": "Weather 3: `int?` (`null`) vs Real `0°C`",
      "zh": "气象实战 3：`int?` (`null`) 与真实 `0°C` 区分"
    },
    "summary": {
      "hu": "Miért rontja el a `?? 0` a téli fagyhullámot, és hogyan védi a `is int t` a 0°C-ot.",
      "en": "Why `?? 0` corrupts cold-snap rankings and how `is int t` protects `0°C`.",
      "zh": "为何 `?? 0` 会破坏寒潮统计，以及如何用 `is int t` 准确保护 `0°C`。"
    },
    "agenticNote": {
      "hu": "A C# `is int t` mintaillesztés egyszerre `null`-ellenőrzés és típusos kicsomagolás — nulla `InvalidOperationException`!",
      "en": "C# `is int t` checks non-null and unwraps in one step—zero `InvalidOperationException` risk!",
      "zh": "C# 的 `is int t` 一步完成判空与解包，零异常风险！"
    },
    "code": "static string Describe(string name, int? temp) => temp switch\n{\n    int t => $\"{name}: {t}C\",\n    null => $\"{name}: OFFLINE\"\n};\n\nConsole.WriteLine(Describe(\"Hill\", 0));\nConsole.WriteLine(Describe(\"Lake\", null));",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "arm 1",
            "v": "int t matches 0 accurately"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `int t` ág minden létező egész számra illeszkedik — a `0`-ra is!",
          "en": "The `int t` arm matches every present integer including `0`!",
          "zh": "`int t` 分支匹配包括 `0` 在内的全部真实整数！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "Hill",
            "v": "0 -> Hill: 0C"
          }
        ],
        "out": [
          "Hill: 0C"
        ],
        "explain": {
          "hu": "A `0°C` aktív mérésként íródik ki.",
          "en": "`0°C` prints accurately as an active reading.",
          "zh": "`0°C` 作为有效读数准确打印。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "Lake",
            "v": "null -> Lake: OFFLINE"
          }
        ],
        "out": [
          "Hill: 0C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "A kikapcsolt szenzor sosem keveredik össze a fagyponttal.",
          "en": "Offline sensors never masquerade as freezing `0°C`.",
          "zh": "离线传感器绝不伪装成零度。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért hibás `s.TempC ?? 0`-t használni a legmelegebb állomás keresése előtt?",
        "en": "Why is it wrong to replace missing values with `s.TempC ?? 0` before finding the warmest station?",
        "zh": "为什么在查找最暖站点前用 `s.TempC ?? 0` 替代缺失值是错误的？"
      },
      "opts": [
        {
          "hu": "Fagyhullámban (−7°C, −2°C, null) a kikapcsolt állomás `0°C`-ként hamisan megnyerné a versenyt!",
          "en": "During a cold snap (−7°C, −2°C, null), the offline station turns into `0°C` and falsely wins!",
          "zh": "在寒潮（-7°C、-2°C、null）中，离线站点会变成 `0°C` 从而误判为最温暖！"
        },
        {
          "hu": "Mert a `??` csak stringekre működik",
          "en": "`??` only works on strings",
          "zh": "`??` 仅支持字符串"
        },
        {
          "hu": "Mert fordítási hibát okoz",
          "en": "Causes a compile error",
          "zh": "导致编译错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Először mindig szűrd ki a `null` szenzorokat (`Where(s => s.TempC is not null)`), csak az aktívakat hasonlítsd!",
        "en": "Always filter out `null` sensors first, then rank only active stations!",
        "zh": "务必先过滤掉 `null` 离线站点，仅对在线站点排名！"
      }
    }
  },
  {
    "id": "cs-43",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 4: `Station` tulajdonságok & `IsOnline`",
      "en": "Weather 4: `Station` Record & `IsOnline` Property",
      "zh": "气象实战 4：`Station` 记录与 `IsOnline` 计算属性"
    },
    "summary": {
      "hu": "Számított expression-bodied tulajdonság egyetlen igazságforrásként.",
      "en": "Expression-bodied computed properties as a single source of truth.",
      "zh": "用表达式主体计算属性维护单一事实来源。"
    },
    "agenticNote": {
      "hu": "A számított `IsOnline => TempC is not null` kizárja az inkonzisztens állapotokat JSON deszerializálás után is!",
      "en": "Computing `IsOnline => TempC is not null` eliminates contradictory states after JSON deserialization!",
      "zh": "通过 `IsOnline => TempC is not null` 派生在线状态，彻底杜绝反序列化后的状态矛盾！"
    },
    "code": "public sealed record Station(string Name, int? TempC)\n{\n    public bool IsOnline => TempC is not null;\n}\n\nvar s = new Station(\"Park\", 0);\nConsole.WriteLine($\"{s.Name} online={s.IsOnline}\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "computed",
            "v": "IsOnline => TempC is not null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `is not null` minta kizárja a hamis túlterhelt `!=` operátorokat is.",
          "en": "`is not null` performs a guaranteed null check unaffected by custom `!=` operators.",
          "zh": "`is not null` 是不受运算符重载影响的绝对可靠判空。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "s",
            "v": "Park (0C)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `0°C` online!",
          "en": "`0°C` is genuinely online!",
          "zh": "读数 `0°C` 属于在线状态！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "IsOnline",
            "v": "True"
          }
        ],
        "out": [
          "Park online=True"
        ],
        "explain": {
          "hu": "Tiszta, megbízható doménmodell.",
          "en": "Clean, invariant-safe domain model.",
          "zh": "简洁且守住不变量的领域模型。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért ajánlott `x is not null` a `x != null` helyett modern C#-ban?",
        "en": "Why is `x is not null` preferred over `x != null` in modern C#?",
        "zh": "现代 C# 中为何推荐 `x is not null` 而非 `x != null`？"
      },
      "opts": [
        {
          "hu": "Garantáltan valódi null-ellenőrzést végez, nem hív meg egyedi túlterhelt `!=` operátort",
          "en": "Guaranteed true null check that cannot be hijacked by an overloaded `!=` operator",
          "zh": "保证执行真正的空引用检查，不会被自定义 `!=` 运算符劫持"
        },
        {
          "hu": "Csak `int?` típusra működik",
          "en": "Only works on `int?`",
          "zh": "仅支持 `int?`"
        },
        {
          "hu": "Lassabb, de szebb",
          "en": "Slower but prettier",
          "zh": "更慢但更好看"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A mintaillesztéses `is null` / `is not null` a C# 9+ hivatalos ajánlott formája.",
        "en": "Pattern-based `is null` / `is not null` is the idiomatic modern C# null check.",
        "zh": "基于模式匹配的 `is null` / `is not null` 是现代 C# 的官方推荐写法。"
      }
    }
  },
  {
    "id": "cs-44",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 5: LINQ rendezés és `ThenBy` döntetlenek",
      "en": "Weather 5: LINQ Ranking & Tie-Breaking",
      "zh": "气象实战 5：LINQ 排名与确定性平局处理"
    },
    "summary": {
      "hu": "Hőmérséklet csökkenő, majd állomásnév ábécés növekvő rendezése.",
      "en": "Descending temperature order with ordinal alphabetical tie-breaking.",
      "zh": "温度降序叠加站点名 `Ordinal` 升序打破平局。"
    },
    "agenticNote": {
      "hu": "Mindig adj meg `StringComparer.Ordinal`-t a `ThenBy`-ban, így magyar/angol/kínai szerveren is azonos a sorrend!",
      "en": "Always pass `StringComparer.Ordinal` in `ThenBy` so rankings match identically across HU/EN/ZH servers!",
      "zh": "在 `ThenBy` 中显式指定 `StringComparer.Ordinal`，保证不同语言环境服务器结果完全一致！"
    },
    "code": "public sealed record Active(string Name, int Temp);\nActive[] list = [new(\"Park\", 18), new(\"Hill\", 18), new(\"Lake\", 12)];\nvar ranked = list.OrderByDescending(s => s.Temp).ThenBy(s => s.Name, StringComparer.Ordinal).ToList();\nConsole.WriteLine($\"#1: {ranked[0].Name} ({ranked[0].Temp}C)\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "tie",
            "v": "Hill=18, Park=18"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Döntetlennél `Hill` előzi meg `Park`-ot determinisztikusan.",
          "en": "On an 18°C tie, `Hill` deterministically ranks ahead of `Park`.",
          "zh": "18°C 平局时 `Hill` 确定性排在 `Park` 之前。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "comparer",
            "v": "StringComparer.Ordinal"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kultúra-független rendezés elkerüli a locale-alapú eltéréseket CI-ben.",
          "en": "Culture-invariant ordering prevents CI locale discrepancies.",
          "zh": "区域无关排序杜绝 CI 环境差异。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "winner",
            "v": "Hill (18C)"
          }
        ],
        "out": [
          "#1: Hill (18C)"
        ],
        "explain": {
          "hu": "Készen áll a teljes Weather Capstone összerakása!",
          "en": "Ready to assemble the complete Weather Report Capstone!",
          "zh": "万事俱备，进入第 45 课完整气象报告实战！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos `StringComparer.Ordinal` használata a `ThenBy(s => s.Name, ...)` hívásban?",
        "en": "Why pass `StringComparer.Ordinal` into `ThenBy(s => s.Name, ...)`?",
        "zh": "为什么在 `ThenBy(s => s.Name, ...)` 中应传入 `StringComparer.Ordinal`？"
      },
      "opts": [
        {
          "hu": "Gyorsabb és garantáltan azonos sorrendet ad minden operációs rendszer nyelvi beállításán",
          "en": "Faster and guarantees identical culture-invariant ordering across all OS locales",
          "zh": "速度更快且保证在任何系统区域设置下排序完全一致"
        },
        {
          "hu": "Fordított sorrendbe teszi a stringeket",
          "en": "Reverses string order",
          "zh": "反转字符串顺序"
        },
        {
          "hu": "Törli a szóközöket",
          "en": "Trims whitespace",
          "zh": "去除空格"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `StringComparer.Ordinal` a .NET teljesítmény- és reprodukálhatósági szabványa azonosítókhoz.",
        "en": "`StringComparer.Ordinal` is the .NET standard for fast, reproducible identifier sorting.",
        "zh": "`StringComparer.Ordinal` 是 .NET 标识符排序的性能与可复现标准。"
      }
    }
  },
  {
    "id": "cs-45",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 6 (Capstone): Teljes Weather Report (`null` vs 0°C)",
      "en": "Weather 6 (Capstone): Build the Weather Report",
      "zh": "气象实战 6（综合项目）：构建完整气象报告 (`null` vs 0°C)"
    },
    "summary": {
      "hu": "Fagyhullám-, döntetlen- és áramszünet-biztos időjárás-jelentés idiomatikus C# 13-ban.",
      "en": "Cold-snap-, tie-, and outage-safe Weather Report in idiomatic C# 13.",
      "zh": "用现代 C# 13 编写寒潮、平局与全离线安全的完整气象报告系统。"
    },
    "agenticNote": {
      "hu": "Figyeld meg a tiszta LINQ + `Station?` kombinációt: `null` sosem válik hamis `0°C`-szá — próbáld ki a Weather Desk szimulátorban!",
      "en": "Clean LINQ + nullable `Station?` keeps `null` strictly separate from `0°C`—test it live in Weather Lab!",
      "zh": "简洁 LINQ 搭配可空 `Station?` 将 `null` 与 `0°C` 彻底隔离——快去互动实验场实测！"
    },
    "code": "public sealed record Station(string Name, int? TempC);\n\nstatic Station? Warmest(IEnumerable<Station> list) => list\n    .Where(s => s.TempC is not null)\n    .OrderByDescending(s => s.TempC!.Value)\n    .ThenBy(s => s.Name, StringComparer.Ordinal)\n    .FirstOrDefault();\n\nStation[] readings = [new(\"Hill\", -7), new(\"Park\", -2), new(\"Lake\", null)];\nvar winner = Warmest(readings);\nConsole.WriteLine(winner is not null ? $\"Warmest: {winner.Name} ({winner.TempC}C)\" : \"No active sensors\");",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "filter",
            "v": "TempC is not null (skips Lake)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az offline Lake (`null`) kimarad, míg egy `0°C`-os mérés teljes joggal bent maradna.",
          "en": "Offline Lake (`null`) is excluded while any genuine `0°C` reading stays included.",
          "zh": "离线湖畔站（`null`）被过滤，真实 `0°C` 读数完整保留。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "winner",
            "v": "Park (-2C)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.FirstOrDefault()` teljes kimaradásnál tisztán `null`-t ad vissza kivétel nélkül!",
          "en": "`.FirstOrDefault()` returns `null` safely on total outage without throwing!",
          "zh": "`.FirstOrDefault()` 在全部离线时安全返回 `null`，绝不崩溃！"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "output",
            "v": "Warmest: Park (-2C)"
          }
        ],
        "out": [
          "Warmest: Park (-2C)"
        ],
        "explain": {
          "hu": "Tiszta, null-biztos és 100% tesztelhető C# 13 záróprojekt.",
          "en": "Clean, null-safe, 100% testable C# 13 capstone.",
          "zh": "优雅、空安全且 100% 可单测的 C# 13 综合项目。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik a fenti `Warmest` függvényben, ha mindhárom állomás `TempC` értéke `null`?",
        "en": "What does `Warmest` return when all three stations have `TempC = null`?",
        "zh": "当三个站点的 `TempC` 全为 `null` 时，上述 `Warmest` 返回什么？"
      },
      "opts": [
        {
          "hu": "`null`-t ad vissza kivétel nélkül, így `'No active sensors'` íródik ki",
          "en": "Returns `null` cleanly with no exception, printing `'No active sensors'`",
          "zh": "无异常安全返回 `null`，优雅输出 `'No active sensors'`"
        },
        {
          "hu": "`InvalidOperationException` kivételt dob",
          "en": "Throws `InvalidOperationException`",
          "zh": "抛出 `InvalidOperationException`"
        },
        {
          "hu": "Visszaadja Lake-et `0°C`-szal",
          "en": "Returns Lake at `0°C`",
          "zh": "返回 0°C 的湖畔站"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `.FirstOrDefault()` a nullable `Station?` típussal együtt teljesen biztonságossá teszi a teljes kimaradást.",
        "en": "`.FirstOrDefault()` combined with nullable `Station?` handles total outages gracefully.",
        "zh": "`.FirstOrDefault()` 结合可空 `Station?` 优雅应对全离线场景。"
      }
    }
  },
  {
    "id": "cs-46",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct & Tool-Calling ágens ciklus C# 13-ban",
      "en": "ReAct & Tool-Calling Agent Loop in C# 13",
      "zh": "C# 13 实现 ReAct 工具调用智能体循环"
    },
    "summary": {
      "hu": "`CancellationToken`- és lépéskorlátos Reason → Act → Observe ciklus Semantic Kernel / `IChatClient` mintával.",
      "en": "Cancellation- and step-bounded Reason → Act → Observe loop with typed tool dispatch.",
      "zh": "结合 `CancellationToken`、最大步数与强类型工具注册表的 ReAct 闭环。"
    },
    "agenticNote": {
      "hu": "Mindig ellenőrizd a `ct.ThrowIfCancellationRequested()`-et minden ReAct lépés elején!",
      "en": "Always call `ct.ThrowIfCancellationRequested()` at the start of every ReAct turn!",
      "zh": "每轮 ReAct 开头务必调用 `ct.ThrowIfCancellationRequested()`！"
    },
    "code": "var tools = new Dictionary<string, Func<string, Task<string>>>\n{\n    [\"weather\"] = async city => { await Task.Delay(5); return $\"{city}: -2C\"; }\n};\n\nstatic async Task<string> RunReActAsync(Dictionary<string, Func<string, Task<string>>> reg, int maxSteps, CancellationToken ct)\n{\n    for (int step = 1; step <= maxSteps; step++)\n    {\n        ct.ThrowIfCancellationRequested();\n        if (reg.TryGetValue(\"weather\", out var fn)) return $\"[step {step}] {await fn(\"Budapest\")}\";\n    }\n    return \"max steps reached\";\n}\n\nConsole.WriteLine(await RunReActAsync(tools, 4, CancellationToken.None));",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "tools",
            "v": "explicit allowlist dictionary"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak regisztrált delegate-ek futhatnak — `TryGetValue` kizárja a hallucinált neveket.",
          "en": "Only allowlisted delegates execute—`TryGetValue` rejects hallucinated tool names.",
          "zh": "仅白名单注册委托可执行，`TryGetValue` 拦截模型幻觉工具名。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "guard",
            "v": "ct + maxSteps=4"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mind az időkeret, mind a lépésszám védi a ciklust.",
          "en": "Both cancellation and step caps bound execution.",
          "zh": "取消令牌与最大步数双重护栏。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "result",
            "v": "[step 1] Budapest: -2C"
          }
        ],
        "out": [
          "[step 1] Budapest: -2C"
        ],
        "explain": {
          "hu": "Tiszta aszinkron .NET 9 ReAct alap.",
          "en": "Clean async .NET 9 ReAct loop foundation.",
          "zh": "简洁异步的 .NET 9 ReAct 核心。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `CancellationToken` + `maxSteps` korlátot egyszerre alkalmazni C# ReAct ágensekben?",
        "en": "Why combine both `CancellationToken` and `maxSteps` in C# ReAct agents?",
        "zh": "为什么要在 C# ReAct 智能体中同时使用 `CancellationToken` 与 `maxSteps`？"
      },
      "opts": [
        {
          "hu": "A `CancellationToken` az időkorlátot/kliens-leállítást, a `maxSteps` a végtelen tool-hívási hurkokat állítja meg",
          "en": "`CancellationToken` enforces deadlines/abort while `maxSteps` halts repetitive tool loops",
          "zh": "`CancellationToken` 控制超时与中断，`maxSteps` 阻断重复工具调用死循环"
        },
        {
          "hu": "Különben nem fordul le az `async`",
          "en": "Required by C# async syntax",
          "zh": "C# 异步语法强制要求"
        },
        {
          "hu": "Gyorsítja a JSON írást",
          "en": "Speeds up JSON",
          "zh": "加速 JSON 写入"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kettős korlát védi mind a válaszidőt, mind a token-számlát.",
        "en": "Dual caps protect both wall-clock latency and token spend.",
        "zh": "双上限同时守护响应延迟与账单预算。"
      }
    }
  },
  {
    "id": "cs-47",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "MCP szerver építése C# / .NET 9-ben (`ModelContextProtocol` SDK)",
      "en": "Building an MCP Server in C# & .NET 9",
      "zh": "用 C# / .NET 9 构建 MCP 服务器"
    },
    "summary": {
      "hu": "Stdio JSON-RPC 2.0 MCP szerver `System.Text.Json`-nel és szigorú `Console.Error` naplózással.",
      "en": "Stdio JSON-RPC 2.0 MCP server with `System.Text.Json` and strict `Console.Error` logs.",
      "zh": "基于 `System.Text.Json` 与规范 `Console.Error` 日志的 .NET 9 MCP 服务器。"
    },
    "agenticNote": {
      "hu": "A hivatalos C# `ModelContextProtocol` SDK `[McpServerTool]` attribútummal közvetlenül összeköthető a .NET DI konténerrel!",
      "en": "The official C# `ModelContextProtocol` SDK maps `[McpServerTool]` straight onto .NET DI services!",
      "zh": "官方 C# `ModelContextProtocol` SDK 通过 `[McpServerTool]` 无缝对接 .NET 依赖注入容器！"
    },
    "code": "using System.Text.Json;\n\nstatic string HandleRpc(string method) => method == \"tools/list\"\n    ? JsonSerializer.Serialize(new { jsonrpc = \"2.0\", id = 1, result = new { tools = new[] { new { name = \"warmest_station\" } } } })\n    : JsonSerializer.Serialize(new { jsonrpc = \"2.0\", id = 1, error = new { code = -32601, message = \"Method not found\" } });\n\nConsole.Error.WriteLine(\"\"\"{\"event\":\"dotnet_mcp_ready\"}\"\"\");\nConsole.Out.WriteLine(HandleRpc(\"tools/list\"));",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "stderr",
            "v": "Console.Error.WriteLine"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`.AddConsole(o => o.LogToStandardErrorThreshold = LogLevel.Trace)` az összes `ILogger` naplót `stderr`-re küldi!",
          "en": "Set `LogToStandardErrorThreshold = LogLevel.Trace` so ALL `ILogger` output goes strictly to `stderr`!",
          "zh": "配置 `LogToStandardErrorThreshold = LogLevel.Trace`，让所有 `ILogger` 日志全部走 `stderr`！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "stdout",
            "v": "clean JSON-RPC 2.0"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[{\"name\":\"warmest_station\"}]}}"
        ],
        "explain": {
          "hu": "Tiszta JSON-RPC keret a `stdout`-on.",
          "en": "Clean JSON-RPC frame emitted on `stdout`.",
          "zh": "`stdout` 输出纯净 JSON-RPC 响应帧。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "NativeAOT",
            "v": "instant startup ready"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[{\"name\":\"warmest_station\"}]}}"
        ],
        "explain": {
          "hu": "Native AOT-tal 15ms alatt indul el minden IDE-ben!",
          "en": "Compiles to Native AOT for ~15ms cold startup in any IDE!",
          "zh": "配合 Native AOT 实现约 15ms 极速冷启动！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik `ConsoleLoggerOptions` beállítás szükséges egy .NET stdio MCP szerverben, hogy az `ILogger` ne szennyezze a `stdout`-ot?",
        "en": "Which `ConsoleLoggerOptions` setting keeps .NET `ILogger` from corrupting `stdout` in a stdio MCP server?",
        "zh": "在 .NET stdio MCP 服务器中需要配置哪项 `ConsoleLoggerOptions` 避免 `ILogger` 污染 `stdout`？"
      },
      "opts": [
        {
          "hu": "`o.LogToStandardErrorThreshold = LogLevel.Trace;`",
          "en": "`o.LogToStandardErrorThreshold = LogLevel.Trace;`",
          "zh": "`o.LogToStandardErrorThreshold = LogLevel.Trace;`"
        },
        {
          "hu": "`o.IncludeScopes = true;`",
          "en": "`o.IncludeScopes = true;`",
          "zh": "`o.IncludeScopes = true;`"
        },
        {
          "hu": "`Console.Clear();`",
          "en": "`Console.Clear();`",
          "zh": "`Console.Clear();`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezzel `Trace`-től `Critical`-ig minden napló a `stderr`-re megy, `stdout` pedig tiszta JSON-RPC marad!",
        "en": "Routes every log level from `Trace` to `Critical` strictly to `stderr`, keeping `stdout` pure JSON-RPC!",
        "zh": "将从 `Trace` 到 `Critical` 的全部日志定向至 `stderr`，保证 `stdout` 零污染！"
      }
    }
  },
  {
    "id": "cs-48",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Többágenses `Task.WhenEach` & `Interlocked` Budget Guard",
      "en": "Multi-Agent `Task.WhenEach` & Budget Cancellation",
      "zh": "多智能体 `Task.WhenEach` 与原子预算熔断"
    },
    "summary": {
      "hu": "Párhuzamos C# alágensek közös `CancellationTokenSource`-szal és lock-free token-limittel.",
      "en": "Parallel C# subagents governed by shared `CancellationTokenSource` and `Interlocked` spend caps.",
      "zh": "用共享 `CancellationTokenSource` 与 `Interlocked` 原子限额编排并发子智能体。"
    },
    "agenticNote": {
      "hu": "Amint `Interlocked.Add(ref spent, cost) > limit`, hívd meg `cts.CancelAsync()`-et — az egész raj azonnal leáll!",
      "en": "The instant `Interlocked.Add(ref spent, cost) > limit`, call `await cts.CancelAsync()` to stop every sibling!",
      "zh": "一旦 `Interlocked.Add` 超过限额，立刻 `await cts.CancelAsync()` 熔断所有兄弟智能体！"
    },
    "code": "using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));\nint spent = 0;\nconst int limit = 1000;\n\nasync Task<string> SubAgentAsync(string role, CancellationToken ct)\n{\n    await Task.Delay(5, ct);\n    if (Interlocked.Add(ref spent, 400) > limit) { await cts.CancelAsync(); ct.ThrowIfCancellationRequested(); }\n    return $\"{role}:ok\";\n}\n\nTask<string>[] swarm = [SubAgentAsync(\"research\", cts.Token), SubAgentAsync(\"audit\", cts.Token)];\nawait foreach (var t in Task.WhenEach(swarm)) Console.WriteLine(await t);\nConsole.WriteLine($\"total spent={spent}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "cts",
            "v": "5s timeout + shared cancel"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen `CancellationTokenSource` vezérli az egész többágenses futást.",
          "en": "One `CancellationTokenSource` governs both timeout and budget circuit-breaking.",
          "zh": "单个 `CancellationTokenSource` 同时负责超时与超支熔断。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "atomic",
            "v": "Interlocked.Add (lock-free)"
          }
        ],
        "out": [
          "research:ok",
          "audit:ok"
        ],
        "explain": {
          "hu": "Az `Interlocked.Add` szálbiztosan számolja a kumulált token-költséget.",
          "en": "`Interlocked.Add` accounts for cumulative tokens across threads safely.",
          "zh": "`Interlocked.Add` 跨线程无锁累计消耗。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "spent",
            "v": "800 / 1000"
          }
        ],
        "out": [
          "research:ok",
          "audit:ok",
          "total spent=800"
        ],
        "explain": {
          "hu": "A `Task.WhenEach` befejezési sorrendben gyűjti össze a kész jelentéseket.",
          "en": "`Task.WhenEach` collects each subagent report the moment it completes.",
          "zh": "`Task.WhenEach` 按完成顺序实时汇总各子智能体结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik metódussal érdemes aszinkron megszakítani egy `CancellationTokenSource`-t .NET 8/9-ben?",
        "en": "Which method cancels a `CancellationTokenSource` asynchronously in .NET 8/9?",
        "zh": "在 .NET 8/9 中推荐用哪个方法异步取消 `CancellationTokenSource`？"
      },
      "opts": [
        {
          "hu": "`await cts.CancelAsync()`",
          "en": "`await cts.CancelAsync()`",
          "zh": "`await cts.CancelAsync()`"
        },
        {
          "hu": "`cts.Abort()`",
          "en": "`cts.Abort()`",
          "zh": "`cts.Abort()`"
        },
        {
          "hu": "`Environment.FailFast()`",
          "en": "`Environment.FailFast()`",
          "zh": "`Environment.FailFast()`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `CancelAsync()` elkerüli a regisztrált visszahívások szinkron blokkolását a hívó szálon.",
        "en": "`CancelAsync()` invokes cancellation callbacks asynchronously without blocking the caller.",
        "zh": "`CancelAsync()` 异步触发取消回调，不阻塞当前线程。"
      }
    }
  },
  {
    "id": "cs-49",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Önjavító C# ágensek: `dotnet build` + `dotnet test` hurok",
      "en": "Compiler & xUnit Self-Healing .NET Agents",
      "zh": "编译器与 xUnit 测试闭环自愈智能体"
    },
    "summary": {
      "hu": "Roslyn hibakódok (`CS8602`, `CA1854`) + xUnit teszteredmények visszacsatolása.",
      "en": "Self-healing loops driven by exact Roslyn codes (`CS8602`, `CA1854`) and xUnit failures.",
      "zh": "由精准 Roslyn 错误码（`CS8602`、`CA1854`）与 xUnit 报错驱动的确定性自愈闭环。"
    },
    "agenticNote": {
      "hu": "A Roslyn hibakódok (pl. `CS8602: Dereference of a possibly null reference`) az LLM-ek számára kristálytiszta javítási útmutatók!",
      "en": "Roslyn diagnostics like `CS8602` give coding agents laser-focused repair instructions!",
      "zh": "Roslyn 诊断码（如 `CS8602` 空引用解引用警告）为智能体指明精准修复方向！"
    },
    "code": "static string Heal(int maxRounds)\n{\n    for (int r = 1; r <= maxRounds; r++)\n    {\n        string diag = r == 1 ? \"Weather.cs(12,18): error CS8602: Dereference of a possibly null reference\" : \"\";\n        if (diag.Length == 0) return $\"GREEN on round {r} (dotnet build + dotnet test)\";\n        Console.WriteLine($\"round {r} repair -> {diag}\");\n    }\n    return \"ESCALATE\";\n}\n\nConsole.WriteLine(Heal(3));",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "round 1",
            "v": "CS8602 caught by Roslyn"
          }
        ],
        "out": [
          "round 1 repair -> Weather.cs(12,18): error CS8602: Dereference of a possibly null reference"
        ],
        "explain": {
          "hu": "A `<TreatWarningsAsErrors>true</TreatWarningsAsErrors>` hibává emeli a `CS8602`-t, mielőtt a kód futna!",
          "en": "`TreatWarningsAsErrors` turns `CS8602` into a hard build error before code ever runs!",
          "zh": "`TreatWarningsAsErrors` 在运行前就将 `CS8602` 拦截为硬性编译错误！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "round 2",
            "v": "ALL GREEN"
          }
        ],
        "out": [
          "round 1 repair -> Weather.cs(12,18): error CS8602: Dereference of a possibly null reference",
          "GREEN on round 2 (dotnet build + dotnet test)"
        ],
        "explain": {
          "hu": "A 2. körben a javított `is not null` minta zöldre fordítja a buildet és teszteket.",
          "en": "Round 2 patches the null guard and turns both build and xUnit tests green.",
          "zh": "第 2 轮补齐判空守卫后编译与测试全绿通过。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "cap",
            "v": "max 3 rounds"
          }
        ],
        "out": [
          "round 1 repair -> Weather.cs(12,18): error CS8602: Dereference of a possibly null reference",
          "GREEN on round 2 (dotnet build + dotnet test)"
        ],
        "explain": {
          "hu": "3 sikertelen kör után emberi jóváhagyásra eszkalál.",
          "en": "Escalates cleanly after 3 rounds to prevent token thrashing.",
          "zh": "超过 3 轮未通过则优雅转交人工处理。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelez a Roslyn `CS8602` figyelmeztetés/hiba C# projektekben?",
        "en": "What does Roslyn diagnostic `CS8602` warn about in C#?",
        "zh": "C# 中的 Roslyn 诊断码 `CS8602` 提示什么问题？"
      },
      "opts": [
        {
          "hu": "Egy potenciálisan `null` referencia ellenőrizetlen elérését (lehetséges `NullReferenceException`)",
          "en": "Dereferencing a possibly `null` reference (potential `NullReferenceException`)",
          "zh": "对可能为 `null` 的引用进行了未检查解引用（潜在空指针异常）"
        },
        {
          "hu": "Hiányzó pontosvesszőt",
          "en": "Missing semicolon",
          "zh": "缺少分号"
        },
        {
          "hu": "Hálózati hibát",
          "en": "Network error",
          "zh": "网络错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `<Nullable>enable</Nullable>` + `CS8602` az egyik legerősebb statikus fegyver .NET ágensek kezében.",
        "en": "Nullable analysis (`CS8602`) catches null dereferences statically during `dotnet build`.",
        "zh": "可空分析（`CS8602`）在 `dotnet build` 阶段即可静态消灭空指针隐患。"
      }
    }
  },
  {
    "id": "cs-50",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Vektor RAG: .NET 9 `TensorPrimitives.CosineSimilarity`",
      "en": "[PRO] Hardware-SIMD Local RAG with `TensorPrimitives`",
      "zh": "[PRO] 基于 .NET 9 `TensorPrimitives` 的 SIMD 本地向量 RAG"
    },
    "summary": {
      "hu": "Beépített AVX-512 / NEON SIMD koszinusz-hasonlóság közvetlenül a .NET 9 BCL-ből!",
      "en": "Built-in AVX-512 / NEON SIMD cosine similarity straight from .NET 9 `TensorPrimitives`!",
      "zh": "直接使用 .NET 9 标准库内置的 AVX-512 / NEON 硬件加速余弦相似度！"
    },
    "agenticNote": {
      "hu": "A `System.Numerics.Tensors.TensorPrimitives.CosineSimilarity` 1 soros, hardveres SIMD vektor-kereső nulla külső C++ DLL nélkül!",
      "en": "`TensorPrimitives.CosineSimilarity` gives hardware-accelerated SIMD RAG retrieval in 1 line of pure C#!",
      "zh": "`TensorPrimitives.CosineSimilarity` 一行纯 C# 代码即可调用硬件级 SIMD 完成本地向量检索！"
    },
    "code": "using System.Numerics.Tensors;\n\nfloat[] q = [0.85f, 0.15f];\nfloat[] doc = [0.90f, 0.10f];\nfloat score = TensorPrimitives.CosineSimilarity(q, doc);\nConsole.WriteLine($\"Top hit Weather.cs#L10 score={score:F4}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "SIMD",
            "v": "AVX2 / AVX-512 / ARM NEON"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A .NET 9 JIT automatikusan a CPU legjobb SIMD utasításkészletét választja futásidőben.",
          "en": ".NET 9 automatically dispatches to AVX-512, AVX2, or ARM NEON at runtime.",
          "zh": ".NET 9 运行时自动调度最优的 AVX-512 / AVX2 / ARM NEON 指令集。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "allocs",
            "v": "0 heap allocations"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`ReadOnlySpan<float>` bemenetekkel 0 allokációval számol.",
          "en": "Operates directly over `ReadOnlySpan<float>` with zero heap allocations.",
          "zh": "直接操作 `ReadOnlySpan<float>`，全程零堆分配。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "score",
            "v": "0.9985"
          }
        ],
        "out": [
          "Top hit Weather.cs#L10 score=0.9985"
        ],
        "explain": {
          "hu": "Forráshivatkozással (`Weather.cs#L10`) adható át a Semantic Kernel kontextusába.",
          "en": "Ready to cite `Weather.cs#L10` directly in Semantic Kernel prompts.",
          "zh": "附带精确行号引用注入 Semantic Kernel 上下文。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik .NET 9 osztály nyújt hardveres SIMD gyorsítású `CosineSimilarity`-t helyi RAG-hoz?",
        "en": "Which .NET 9 class provides hardware-accelerated SIMD `CosineSimilarity` for local RAG?",
        "zh": "哪个 .NET 9 类为本地 RAG 提供硬件级 SIMD 加速的 `CosineSimilarity`？"
      },
      "opts": [
        {
          "hu": "`System.Numerics.Tensors.TensorPrimitives`",
          "en": "`System.Numerics.Tensors.TensorPrimitives`",
          "zh": "`System.Numerics.Tensors.TensorPrimitives`"
        },
        {
          "hu": "`System.Math.Cos`",
          "en": "`System.Math.Cos`",
          "zh": "`System.Math.Cos`"
        },
        {
          "hu": "`System.Text.Encoding`",
          "en": "`System.Text.Encoding`",
          "zh": "`System.Text.Encoding`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `TensorPrimitives` több tucat vektoros AI műveletet (Dot, SoftMax, CosineSimilarity) ad natív SIMD sebességgel.",
        "en": "`TensorPrimitives` ships hardware-SIMD `CosineSimilarity`, `Dot`, `SoftMax`, and more in pure .NET.",
        "zh": "`TensorPrimitives` 原生提供余弦相似度、点积、SoftMax 等数十种硬件加速向量算子。"
      }
    }
  },
  {
    "id": "cs-51",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Homokozós (Sandboxed) .NET Ágens-futtatás",
      "en": "[PRO] Sandboxed .NET Agent Execution",
      "zh": "[PRO] 沙箱化 .NET 智能体安全执行"
    },
    "summary": {
      "hu": "Engedélylistás parancsok, tiszta `Environment` és `Path.GetFullPath` könyvtárbörtön.",
      "en": "Allowlisted binaries, sanitized process environment, and canonical root jail.",
      "zh": "命令白名单、清理敏感环境变量与规范路径目录牢笼。"
    },
    "agenticNote": {
      "hu": "Alfolyamat indításakor töröld a titkos API-kulcsokat a `psi.Environment`-ből, hogy egy teszt vagy szkript ne olvashassa ki őket!",
      "en": "Clear secret API keys from `psi.Environment` before spawning child commands so untrusted scripts cannot read them!",
      "zh": "拉起子进程前务必从 `psi.Environment` 中移除敏感密钥，防止脚本窃取凭据！"
    },
    "code": "HashSet<string> allow = [\"dotnet\", \"git\"];\nstatic bool Allowed(HashSet<string> a, string bin) => a.Contains(bin);\n\nConsole.WriteLine($\"dotnet={Allowed(allow, \"dotnet\")} curl={Allowed(allow, \"curl\")}\");",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "policy",
            "v": "default-deny allowlist"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak kifejezetten jóváhagyott binárisok (`dotnet`, `git`) futhatnak.",
          "en": "Only explicitly audited binaries (`dotnet`, `git`) pass policy.",
          "zh": "仅放行经审计的白名单命令（`dotnet`、`git`）。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "curl",
            "v": "BLOCKED"
          }
        ],
        "out": [
          "dotnet=True curl=False"
        ],
        "explain": {
          "hu": "Kifelé kommunikáló eszközök (`curl`, `powershell`, `bash`) alapból tiltottak.",
          "en": "Exfiltration and shell tools (`curl`, `powershell`, `bash`) are denied by default.",
          "zh": "外联与任意 Shell 工具默认全部拦截。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "isolation",
            "v": "container + WaitForExitAsync(ct)"
          }
        ],
        "out": [
          "dotnet=True curl=False"
        ],
        "explain": {
          "hu": "Produkcióban mindig konténer/cgroup határral és időkorláttal együtt futtasd.",
          "en": "Combine with container isolation and strict `WaitForExitAsync(ct)` timeouts.",
          "zh": "生产中务必叠加容器隔离与严格超时控制。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes eltávolítani az API-kulcsokat a `psi.Environment`-ből gyermekfolyamat indítása előtt?",
        "en": "Why strip API keys from `psi.Environment` before spawning an agent child process?",
        "zh": "启动智能体子进程前为何要清理 `psi.Environment` 中的 API 密钥？"
      },
      "opts": [
        {
          "hu": "Hogy egy külső teszt vagy csomag-szkript ne szivárogtathassa ki a gazdafolyamat titkait",
          "en": "Prevents untrusted tests or build scripts from reading or exfiltrating host secrets",
          "zh": "防止不可信测试代码或构建脚本读取并窃取宿主密钥"
        },
        {
          "hu": "Különben a `dotnet` nem indul el",
          "en": "`dotnet` refuses to start otherwise",
          "zh": "否则 `dotnet` 无法启动"
        },
        {
          "hu": "Gyorsítja a hálózatot",
          "en": "Speeds up networking",
          "zh": "加速网络"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A legkisebb jogosultság elve (least privilege) elengedhetetlen a Zero-Trust ágens-futtatásnál.",
        "en": "Least-privilege environment hygiene is mandatory for zero-trust agent runners.",
        "zh": "最小权限环境隔离是零信任智能体执行器的必备要求。"
      }
    }
  },
  {
    "id": "cs-52",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] .NET 9 Native AOT: Egyetlen natív bináris",
      "en": "[PRO] .NET 9 Native AOT Single-File Binaries",
      "zh": "[PRO] .NET 9 Native AOT 单文件原生二进制"
    },
    "summary": {
      "hu": "`<PublishAot>true</PublishAot>`: ~15 ms indulás, minimális RAM és nulla .NET runtime telepítés!",
      "en": "`<PublishAot>true</PublishAot>`: ~15ms cold starts, tiny RAM, zero .NET runtime required!",
      "zh": "`<PublishAot>true</PublishAot>`：约 15ms 冷启动、极小内存且无需安装 .NET 运行时！"
    },
    "agenticNote": {
      "hu": "Native AOT + `[JsonSerializable]` párossal C# MCP szervered ugyanolyan gyorsan indul, mint egy Go vagy Rust bináris!",
      "en": "Pairing Native AOT with `[JsonSerializable]` makes your C# MCP server cold-start like Go or Rust!",
      "zh": "Native AOT 结合 `[JsonSerializable]` 让 C# MCP 服务器拥有媲美 Go/Rust 的极速冷启动！"
    },
    "code": "string aotSnippet = \"\"\"\n<PropertyGroup>\n  <PublishAot>true</PublishAot>\n  <InvariantGlobalization>true</InvariantGlobalization>\n</PropertyGroup>\n\"\"\";\nConsole.WriteLine($\"Native AOT profile ready ({aotSnippet.Length} chars)\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "PublishAot",
            "v": "compiles directly to native machine code"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Native AOT eltávolítja a JIT fordítót és közvetlenül natív ELF/Mach-O/PE binárist készít.",
          "en": "Native AOT compiles IL ahead-of-time into a standalone native executable.",
          "zh": "Native AOT 提前编译为独立原生可执行文件，无需 JIT 与运行时。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "source-gen",
            "v": "JsonSerializerContext + GeneratedRegex"
          }
        ],
        "out": [],
        "explain": {
          "hu": "AOT módban a reflexió helyett source generatorokat használunk (`[JsonSerializable]`).",
          "en": "Source generators (`[JsonSerializable]`, `[GeneratedRegex]`) replace runtime reflection.",
          "zh": "AOT 模式下通过源码生成器完全替代运行时反射。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "cold_start",
            "v": "~15ms"
          }
        ],
        "out": [
          "Native AOT profile ready (115 chars)"
        ],
        "explain": {
          "hu": "Tökéletes AWS Lambda, Azure Functions és CLI/MCP eszközök számára!",
          "en": "Ideal for serverless functions, containers, CLIs, and MCP servers!",
          "zh": "非常适合无服务器函数、精简容器、CLI 与 MCP 工具！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos `[JsonSerializable]` Source Generator használata .NET 9 Native AOT publikálásnál?",
        "en": "Why use `[JsonSerializable]` source generation when publishing with .NET 9 Native AOT?",
        "zh": "使用 .NET 9 Native AOT 发布时为何必须配合 `[JsonSerializable]` 源码生成器？"
      },
      "opts": [
        {
          "hu": "Kiváltja a futásidejű reflexiót, így a trimmer nem távolítja el a típus-metaadatokat és gyorsabb a JSON",
          "en": "Replaces runtime reflection so trimming stays safe and JSON serialization runs faster",
          "zh": "替代运行时反射，确保裁剪安全且大幅提升 JSON 性能与冷启动速度"
        },
        {
          "hu": "Kikapcsolja a UTF-8 kódolást",
          "en": "Disables UTF-8",
          "zh": "关闭 UTF-8"
        },
        {
          "hu": "Kötelező csak tesztekhez",
          "en": "Tests only",
          "zh": "仅测试需要"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A source generation a modern .NET 9 AOT ökoszisztéma sarokköve.",
        "en": "Compile-time source generation is the backbone of modern .NET 9 Native AOT.",
        "zh": "编译期源码生成是现代 .NET 9 Native AOT 生态的基石。"
      }
    }
  },
  {
    "id": "cs-53",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Allocation `Span<T>` & `ArrayPool<T>`",
      "en": "[PRO] Zero-Allocation `Span<T>` & `ArrayPool<T>`",
      "zh": "[PRO] 零分配 `Span<T>` 与 `ArrayPool<T>` 缓冲池"
    },
    "summary": {
      "hu": "GC szünetek minimalizálása nagy forgalmú .NET 9 szerverekben `ArrayPool<byte>.Shared`-del.",
      "en": "Minimize GC pauses in high-RPS .NET 9 services with `Span<T>` and `ArrayPool<byte>.Shared`.",
      "zh": "借助 `Span<T>` 与 `ArrayPool<byte>.Shared` 最大限度降低高并发 GC 停顿。"
    },
    "agenticNote": {
      "hu": "A `ArrayPool<T>.Shared.Rent()`-tel bérelt puffert MINDIG `finally`-ban add vissza `Return(buf, clearArray: true)`-val, ha érzékeny adatot tárolt!",
      "en": "Always return `ArrayPool` buffers in `finally` with `clearArray: true` whenever they held sensitive data!",
      "zh": "租借自 `ArrayPool` 的缓冲若存过敏感数据，务必在 `finally` 中 `Return(buf, clearArray: true)` 清零归还！"
    },
    "code": "using System.Buffers;\n\nbyte[] buf = ArrayPool<byte>.Shared.Rent(256);\ntry\n{\n    Span<byte> slice = buf.AsSpan(0, 4);\n    slice[0] = 78; slice[1] = 71; slice[2] = 68; slice[3] = 33;\n    Console.WriteLine($\"Pooled bytes: {System.Text.Encoding.ASCII.GetString(slice)}\");\n}\nfinally { ArrayPool<byte>.Shared.Return(buf, clearArray: true); }",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "Rent(256)",
            "v": "length may be >= 256!"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Rent(256)` legalább 256 bájtos tömböt ad (lehet nagyobb is) — ezért mindig `.AsSpan(0, exactLen)`-nel szeletelj!",
          "en": "`Rent(256)` may return a larger array—always slice with `.AsSpan(0, exactLen)`!",
          "zh": "`Rent(256)` 可能返回更大数组，务必用 `.AsSpan(0, exactLen)` 精确切片！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "slice",
            "v": "\"NGD!\" (0 new arrays)"
          }
        ],
        "out": [
          "Pooled bytes: NGD!"
        ],
        "explain": {
          "hu": "Nulla Gen0/Gen2 GC terhelés nagy terhelésű stream-feldolgozásnál.",
          "en": "Zero GC allocation pressure on hot streaming paths.",
          "zh": "高频流处理热路径零 GC 压力。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "Return",
            "v": "clearArray: true (no secret leak)"
          }
        ],
        "out": [
          "Pooled bytes: NGD!"
        ],
        "explain": {
          "hu": "A `clearArray: true` lenullázza a bájtokat, hogy a következő kérés ne láthassa az előző adatait.",
          "en": "`clearArray: true` wipes bytes so subsequent requests never see prior data.",
          "zh": "`clearArray: true` 清零缓冲区，杜绝跨请求数据残留。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos `clearArray: true` átadása `ArrayPool<byte>.Shared.Return`-nek titkos vagy felhasználói adatoknál?",
        "en": "Why pass `clearArray: true` to `ArrayPool<byte>.Shared.Return` when buffers held user/secret data?",
        "zh": "归还存有敏感数据的 `ArrayPool<byte>` 缓冲时为何要传 `clearArray: true`？"
      },
      "opts": [
        {
          "hu": "Lenullázza a puffert visszavételkor, megelőzve az adatszivárgást későbbi bérletek felé",
          "en": "Zeros out the buffer before reuse so future renters cannot read stale sensitive bytes",
          "zh": "归还前清零内存，防止后续租借方读到上一请求的敏感残留数据"
        },
        {
          "hu": "Különben a tömb mérete 0 lesz",
          "en": "Otherwise array length becomes 0",
          "zh": "否则数组长度变 0"
        },
        {
          "hu": "Törli az egész `ArrayPool`-t",
          "en": "Clears the entire pool",
          "zh": "清空整个缓冲池"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Biztonsági alapelv minden megosztott memóriapoolnál .NET-ben.",
        "en": "A critical security hygiene rule for any shared buffer pool in .NET.",
        "zh": "这是 .NET 所有共享缓冲池不可或缺的安全准则。"
      }
    }
  },
  {
    "id": "cs-54",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Záróprojekt: Autonóm C# & .NET 9 Repo Auditor Ágens",
      "en": "[PRO] Capstone: Autonomous C# & .NET 9 Repo Auditor",
      "zh": "[PRO] 终极实战：自治 C# / .NET 9 仓库审计智能体"
    },
    "summary": {
      "hu": "Összeköti a nullable biztonságot, Roslyn `-Werror`-t, `TensorPrimitives` RAG-ot, MCP-t és xUnit kaput.",
      "en": "Unites nullable safety, Roslyn analyzers, `TensorPrimitives` RAG, MCP, and `dotnet test` gates.",
      "zh": "融合可空安全、Roslyn 分析器、`TensorPrimitives` RAG、MCP 与 `dotnet test` 门禁的终极自治审计智能体。"
    },
    "agenticNote": {
      "hu": "Gratulálunk! Ez a teljes vállalati .NET 9 & Semantic Kernel ágens-architektúra — másold ki a kész sablonokat az Ágens Stúdióból!",
      "en": "Congratulations! You've mastered enterprise .NET 9 & Semantic Kernel agent architecture—grab the full blueprints in Agentic Studio!",
      "zh": "恭喜通关！你已掌握企业级 .NET 9 与 Semantic Kernel 智能体架构——前往智能体工坊复制完整蓝图！"
    },
    "code": "public sealed record Finding(string Rule, bool Passed);\n\nstatic string Audit(IEnumerable<Finding> checks)\n    => checks.All(c => c.Passed) ? \"PASS\" : \"BLOCK\";\n\nFinding[] gates = [new(\"nullable-enable\", true), new(\"dotnet-test\", true), new(\"stderr-mcp-logs\", true)];\nConsole.WriteLine($\"C# / .NET 9 Repo Auditor: {Audit(gates)}\");",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "policy",
            "v": "checks.All(c => c.Passed)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Fail-closed kiadási kapu: egyetlen sikertelen ellenőrzés is `BLOCK`-ot ad.",
          "en": "Fail-closed release gate: every single check must pass.",
          "zh": "默认拒绝发布门禁：任意一项不通过即返回 `BLOCK`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "gates",
            "v": "3 / 3 green"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nullable + Roslyn + xUnit + MCP `stderr` naplózás mind ellenőrizve.",
          "en": "Nullable + Roslyn + xUnit + MCP `stderr` compliance all verified.",
          "zh": "可空安全、Roslyn 规则、xUnit 测试与 MCP 日志全部合规。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "status",
            "v": "PASS"
          }
        ],
        "out": [
          "C# / .NET 9 Repo Auditor: PASS"
        ],
        "explain": {
          "hu": "Készen áll a Native AOT / ASP.NET Core 9 produkciós kiadásra!",
          "en": "Cleared for Native AOT / ASP.NET Core 9 production release!",
          "zh": "审计全部绿灯通过，可发布 Native AOT / ASP.NET Core 9 生产环境！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 4 pillér alkotja egy vállalati C# 13 / .NET 9 ágens-rendszer biztonsági alapját?",
        "en": "Which 4 pillars form the reliability core of an enterprise C# 13 / .NET 9 agent system?",
        "zh": "哪四大支柱构筑了企业级 C# 13 / .NET 9 智能体系统的安全基石？"
      },
      "opts": [
        {
          "hu": "`Nullable=enable` + `TreatWarningsAsErrors`, `dotnet build && dotnet test`, `CancellationToken` + `Interlocked` budget, `ArgumentList` + `stderr` MCP logs",
          "en": "`Nullable=enable` + `TreatWarningsAsErrors`, `dotnet build && dotnet test`, `CancellationToken` + `Interlocked` budgets, and `ArgumentList` + `stderr` MCP logs",
          "zh": "`Nullable=enable` + 警告视错、`dotnet build && dotnet test`、`CancellationToken` + 原子预算、`ArgumentList` + `stderr` MCP 日志"
        },
        {
          "hu": "`.Result` blokkolás, `FromSqlRaw` string-összefűzés, `UseShellExecute = true` és `Console.WriteLine` MCP debug",
          "en": "`.Result` blocking, `FromSqlRaw` string concat, `UseShellExecute = true`, and `Console.WriteLine` MCP debug",
          "zh": "`.Result` 阻塞、`FromSqlRaw` 拼串、`UseShellExecute = true` 与 `stdout` 调试日志"
        },
        {
          "hu": "Csak vizuális átnézés",
          "en": "Manual eyeballing only",
          "zh": "纯人工目测"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A .NET 9 típusrendszere, Roslyn elemzői és AOT eszköztára világszínvonalú alapot ad AI ágensekhez.",
        "en": ".NET 9's type system, Roslyn analyzers, and Native AOT give enterprise AI agents rock-solid footing.",
        "zh": ".NET 9 的类型系统、Roslyn 分析器与 Native AOT 为企业级 AI 智能体提供坚实底座。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
