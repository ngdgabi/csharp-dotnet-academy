window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "`int?` mintaillesztés `0`-val",
        "en": "`int?` Pattern Match with `0`",
        "zh": "`int?` 匹配 `0`"
      },
      "prompt": {
        "hu": "Mit ír ki ez a C# 13 kódrészlet?",
        "en": "What does this C# 13 snippet print?",
        "zh": "以下 C# 13 代码输出什么？"
      },
      "code": "int? t = 0;\nConsole.WriteLine(t is int v ? $\"OK:{v}\" : \"OFFLINE\");",
      "options": [
        {
          "hu": "`OK:0`",
          "en": "`OK:0`",
          "zh": "`OK:0`"
        },
        {
          "hu": "`OFFLINE`",
          "en": "`OFFLINE`",
          "zh": "`OFFLINE`"
        },
        {
          "hu": "`NullReferenceException`",
          "en": "`NullReferenceException`",
          "zh": "`NullReferenceException`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `0` érvényes `int` érték, nem `null`, így `t is int v` igaz és `v = 0`.",
        "en": "`0` is a real `int`, not `null`, so `t is int v` matches with `v = 0`.",
        "zh": "`0` 是合法整数而非 `null`，因此匹配并输出 `OK:0`。"
      }
    },
    {
      "title": {
        "hu": "`record` `with` klónozás",
        "en": "`record` `with` Expression",
        "zh": "`record` 的 `with` 拷贝"
      },
      "prompt": {
        "hu": "Mi lesz `a.Temp` értéke a kiíráskor?",
        "en": "What is `a.Temp` when printed?",
        "zh": "最终打印的 `a.Temp` 是多少？"
      },
      "code": "public sealed record S(string Name, int Temp);\nvar a = new S(\"Hill\", -7);\nvar b = a with { Temp = 5 };\nConsole.WriteLine(a.Temp);",
      "options": [
        {
          "hu": "`-7`",
          "en": "`-7`",
          "zh": "`-7`"
        },
        {
          "hu": "`5`",
          "en": "`5`",
          "zh": "`5`"
        },
        {
          "hu": "`0`",
          "en": "`0`",
          "zh": "`0`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `with` új példányt hoz létre, `a` megváltoztathatatlanul `-7` marad.",
        "en": "`with` creates a fresh copy; `a` remains immutably `-7`.",
        "zh": "`with` 返回新副本，原对象 `a` 不可变，仍为 `-7`。"
      }
    },
    {
      "title": {
        "hu": "LINQ `FirstOrDefault` üres listán",
        "en": "LINQ `FirstOrDefault` on Empty Sequence",
        "zh": "空序列上的 `FirstOrDefault`"
      },
      "prompt": {
        "hu": "Mit ír ki ez a sor?",
        "en": "What does this line print?",
        "zh": "这行代码输出什么？"
      },
      "code": "int?[] arr = [null, null];\nvar w = arr.Where(x => x is not null).FirstOrDefault();\nConsole.WriteLine(w is null);",
      "options": [
        {
          "hu": "`True`",
          "en": "`True`",
          "zh": "`True`"
        },
        {
          "hu": "`False`",
          "en": "`False`",
          "zh": "`False`"
        },
        {
          "hu": "`InvalidOperationException`",
          "en": "`InvalidOperationException`",
          "zh": "`InvalidOperationException`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az üres `IEnumerable<int?>` esetén `FirstOrDefault()` biztonságosan `null`-t ad vissza.",
        "en": "On an empty `IEnumerable<int?>`, `FirstOrDefault()` safely returns `null`.",
        "zh": "在空的 `IEnumerable<int?>` 上 `FirstOrDefault()` 安全返回 `null`。"
      }
    },
    {
      "title": {
        "hu": "C# `^1` indexelés",
        "en": "Index-from-End `^1`",
        "zh": "倒数索引 `^1`"
      },
      "prompt": {
        "hu": "Melyik állomás jelenik meg?",
        "en": "Which station prints?",
        "zh": "打印哪个站点名？"
      },
      "code": "string[] s = [\"Hill\", \"Park\", \"Lake\"];\nConsole.WriteLine(s[^1]);",
      "options": [
        {
          "hu": "`Hill`",
          "en": "`Hill`",
          "zh": "`Hill`"
        },
        {
          "hu": "`Park`",
          "en": "`Park`",
          "zh": "`Park`"
        },
        {
          "hu": "`Lake`",
          "en": "`Lake`",
          "zh": "`Lake`"
        }
      ],
      "answer": 2,
      "explain": {
        "hu": "A `^1` az utolsó elemet jelenti (`Lake`).",
        "en": "`^1` indexes the final element (`Lake`).",
        "zh": "`^1` 指向最后一个元素 `Lake`。"
      }
    },
    {
      "title": {
        "hu": ".NET 9 `CountBy`",
        "en": ".NET 9 `CountBy`",
        "zh": ".NET 9 `CountBy` 计数"
      },
      "prompt": {
        "hu": "Hány párt ad vissza `CountBy`?",
        "en": "How many `(key, count)` pairs does `CountBy` yield?",
        "zh": "`CountBy` 会产出多少组 `(key, count)`？"
      },
      "code": "string[] xs = [\"ok\", \"retry\", \"ok\", \"ok\"];\nConsole.WriteLine(xs.CountBy(x => x).Count());",
      "options": [
        {
          "hu": "`2` (`ok:3`, `retry:1`)",
          "en": "`2` (`ok:3`, `retry:1`)",
          "zh": "`2`（`ok:3`、`retry:1`）"
        },
        {
          "hu": "`4`",
          "en": "`4`",
          "zh": "`4`"
        },
        {
          "hu": "`1`",
          "en": "`1`",
          "zh": "`1`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Két egyedi kulcs van (`ok` és `retry`).",
        "en": "There are two distinct keys (`ok` and `retry`).",
        "zh": "共有两个唯一键（`ok` 与 `retry`）。"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Építs `null`-biztos C# 13 `Warmest` metódust",
        "en": "Build a `null`-Safe C# 13 `Warmest` Method",
        "zh": "组装空安全的 C# 13 `Warmest` 方法"
      },
      "correctLines": [
        "static Station? Warmest(IEnumerable<Station> list) => list",
        "    .Where(s => s.TempC is not null)",
        "    .OrderByDescending(s => s.TempC!.Value)",
        "    .ThenBy(s => s.Name, StringComparer.Ordinal)",
        "    .FirstOrDefault();"
      ],
      "scrambledOrder": [
        2,
        0,
        4,
        1,
        3
      ],
      "hint": {
        "hu": "Szignatúra → `Where` (null kiszűrés) → `OrderByDescending` → `ThenBy` → `FirstOrDefault`.",
        "en": "Signature → `Where` → `OrderByDescending` → `ThenBy` → `FirstOrDefault`.",
        "zh": "依次为签名、`Where` 判空、`OrderByDescending`、`ThenBy`、`FirstOrDefault`。"
      }
    },
    {
      "title": {
        "hu": "Szivárgásmentes `SemaphoreSlim` guard",
        "en": "Leak-Proof `SemaphoreSlim` Guard",
        "zh": "防泄漏 `SemaphoreSlim` 并发锁"
      },
      "correctLines": [
        "await sem.WaitAsync(ct);",
        "try",
        "{",
        "    return await CallLlmAsync(ct);",
        "}",
        "finally { sem.Release(); }"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2,
        5,
        4
      ],
      "hint": {
        "hu": "`WaitAsync(ct)` előbb, majd `try { ... } finally { sem.Release(); }`.",
        "en": "Acquire with `WaitAsync(ct)` first, then `try { ... } finally { sem.Release(); }`.",
        "zh": "先 `WaitAsync(ct)`，再在 `try`/`finally` 中确保 `sem.Release()`。"
      }
    },
    {
      "title": {
        "hu": "Biztonságos `ProcessStartInfo.ArgumentList`",
        "en": "Safe `ProcessStartInfo.ArgumentList`",
        "zh": "安全 `ProcessStartInfo.ArgumentList`"
      },
      "correctLines": [
        "var psi = new ProcessStartInfo(\"dotnet\") { UseShellExecute = false };",
        "psi.ArgumentList.Add(\"test\");",
        "psi.ArgumentList.Add(\"--nologo\");",
        "using var proc = Process.Start(psi)!;",
        "await proc.WaitForExitAsync(ct);"
      ],
      "scrambledOrder": [
        2,
        0,
        1,
        4,
        3
      ],
      "hint": {
        "hu": "Konstruktor `UseShellExecute = false`, `ArgumentList.Add`, `Process.Start`, végül `WaitForExitAsync`.",
        "en": "Construct with `UseShellExecute = false`, add args, start process, await exit.",
        "zh": "先创建并禁 Shell，添加参数，启动进程，异步等待退出。"
      }
    },
    {
      "title": {
        "hu": "`ArrayPool` zérózott visszaadás",
        "en": "`ArrayPool` Safe Rent & Wipe",
        "zh": "`ArrayPool` 安全租借与清零归还"
      },
      "correctLines": [
        "byte[] buf = ArrayPool<byte>.Shared.Rent(256);",
        "try",
        "{",
        "    Process(buf.AsSpan(0, 64));",
        "}",
        "finally { ArrayPool<byte>.Shared.Return(buf, clearArray: true); }"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2,
        5,
        4
      ],
      "hint": {
        "hu": "`Rent` → `try` → `AsSpan` feldolgozás → `finally` + `clearArray: true`.",
        "en": "Rent first, slice with `AsSpan` inside `try`, return with `clearArray: true` in `finally`.",
        "zh": "先 `Rent`，`try` 内 `AsSpan` 处理，`finally` 清零归还。"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "LINQ & Async Aréna #1: `.Result` deadlock",
        "en": "LINQ & Async Arena #1: `.Result` Starvation",
        "zh": "LINQ 与异步竞技场 #1：`.Result` 阻塞饥饿"
      },
      "prompt": {
        "hu": "Egy ASP.NET Core 9 végpont 200 párhuzamos kérésnél belassul és leáll. Mi a hiba ebben a sorban?",
        "en": "An ASP.NET Core 9 endpoint stalls under 200 concurrent requests. What is wrong with this line?",
        "zh": "某 ASP.NET Core 9 接口在 200 并发下卡死，这行代码错在哪？"
      },
      "code": "var text = llmClient.CompleteAsync(prompt).Result;",
      "options": [
        {
          "hu": "A `.Result` szinkron blokkolja a thread-pool szálat — cseréld `await llmClient.CompleteAsync(prompt, ct)`-re!",
          "en": "`.Result` blocks a thread-pool thread synchronously—use `await llmClient.CompleteAsync(prompt, ct)`!",
          "zh": "`.Result` 同步阻塞线程池线程——应改为 `await llmClient.CompleteAsync(prompt, ct)`！"
        },
        {
          "hu": "A `var` kulcsszó lassú",
          "en": "`var` is slow",
          "zh": "`var` 太慢"
        },
        {
          "hu": "Hiányzik a `new`",
          "en": "Missing `new`",
          "zh": "缺少 `new`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Soha ne keverj szinkron `.Result`/`.Wait()` hívást aszinkron szerverben!",
        "en": "Never perform sync-over-async blocking in ASP.NET Core!",
        "zh": "在 ASP.NET Core 中严禁同步阻塞异步任务！"
      }
    },
    {
      "title": {
        "hu": "LINQ & Async Aréna #2: `async void` csapda",
        "en": "LINQ & Async Arena #2: The `async void` Crash",
        "zh": "LINQ 与异步竞技场 #2：`async void` 进程崩溃"
      },
      "prompt": {
        "hu": "Mi történik, ha egy `async void RunTool()` metódusban kezeletlen kivétel keletkezik?",
        "en": "What happens if an unhandled exception is thrown inside `async void RunTool()`?",
        "zh": "`async void RunTool()` 内部抛出未捕获异常会发生什么？"
      },
      "options": [
        {
          "hu": "A hívó `try/catch` NEM tudja elkapni, és összeomlasztja az egész .NET folyamatot — használj `async Task`-ot!",
          "en": "Callers CANNOT catch it and it crashes the entire .NET process—always return `async Task`!",
          "zh": "调用方的 `try/catch` 无法捕获，直接击溃整个 .NET 进程——必须返回 `async Task`！"
        },
        {
          "hu": "Csendben naplózódik",
          "en": "Silently logged",
          "zh": "静默记录日志"
        },
        {
          "hu": "Automatikusan újrapróbálkozik",
          "en": "Auto-retries",
          "zh": "自动重试"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az `async void` kizárólag régi UI eseménykezelők miatt létezik; minden más esetben `async Task` kötelező.",
        "en": "Reserve `async void` strictly for UI event handlers; always return `Task` elsewhere.",
        "zh": "除传统 UI 事件外，所有异步方法必须返回 `Task`。"
      }
    },
    {
      "title": {
        "hu": "LINQ & Async Aréna #3: Dupla LINQ futtatás",
        "en": "LINQ & Async Arena #3: Multiple Enumeration",
        "zh": "LINQ 与异步竞技场 #3：重复枚举"
      },
      "prompt": {
        "hu": "Egy költséges `IEnumerable<Chunk>` lekérdezésen egymás után `.Count()`-ot és `foreach`-et hívsz. Mi történik?",
        "en": "You call `.Count()` and then `foreach` on an unmaterialized `IEnumerable<Chunk>`. What happens?",
        "zh": "对未物化的 `IEnumerable<Chunk>` 先调用 `.Count()` 再 `foreach` 会发生什么？"
      },
      "options": [
        {
          "hu": "A teljes szűrés/generátor KÉTSZER fut le — hívd meg egyszer `.ToList()`-et vagy `.TryGetNonEnumeratedCount()`-ot!",
          "en": "The whole pipeline executes TWICE—materialize once with `.ToList()`!",
          "zh": "整条查询流水线会重复执行两次——应先 `.ToList()` 物化一次！"
        },
        {
          "hu": "A LINQ automatikusan cache-eli",
          "en": "LINQ caches results automatically",
          "zh": "LINQ 自动缓存结果"
        },
        {
          "hu": "A `foreach` üres lesz",
          "en": "`foreach` is empty",
          "zh": "`foreach` 为空"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A lusta `IEnumerable` minden bejáráskor elölről kiértékelődik.",
        "en": "Deferred `IEnumerable` re-executes from scratch on each enumeration.",
        "zh": "延迟求值的 `IEnumerable` 每次遍历都会从头重新执行。"
      }
    },
    {
      "title": {
        "hu": "LINQ & Async Aréna #4: `HttpClient` kimerülés",
        "en": "LINQ & Async Arena #4: Socket Exhaustion",
        "zh": "LINQ 与异步竞技场 #4：套接字耗尽"
      },
      "prompt": {
        "hu": "Hogyan injektálj `HttpClient`-et egy ASP.NET Core 9 szolgáltatásba socket-kimerülés nélkül?",
        "en": "How should you inject `HttpClient` in ASP.NET Core 9 to avoid socket exhaustion?",
        "zh": "在 ASP.NET Core 9 中如何注入 `HttpClient` 以防止套接字耗尽？"
      },
      "options": [
        {
          "hu": "`IHttpClientFactory` (`builder.Services.AddHttpClient(...)`) + `.AddStandardResilienceHandler()`",
          "en": "`IHttpClientFactory` (`builder.Services.AddHttpClient(...)`) + `.AddStandardResilienceHandler()`",
          "zh": "`IHttpClientFactory` 搭配 `.AddStandardResilienceHandler()`"
        },
        {
          "hu": "`using var c = new HttpClient();` minden ciklusban",
          "en": "`using var c = new HttpClient();` inside every loop",
          "zh": "每次循环 `using var c = new HttpClient()`"
        },
        {
          "hu": "Nyers TCP socketek kézzel",
          "en": "Manual raw sockets",
          "zh": "手写裸套接字"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A factory kezeli a `HttpMessageHandler` poolt és a DNS frissítést is.",
        "en": "`IHttpClientFactory` manages handler pooling, DNS rotation, and resilience pipelines.",
        "zh": "`IHttpClientFactory` 统一托管连接池、DNS 轮换与弹性重试。"
      }
    },
    {
      "title": {
        "hu": "LINQ & Async Aréna #5: `lock` + `await`",
        "en": "LINQ & Async Arena #5: Async Critical Section",
        "zh": "LINQ 与异步竞技场 #5：异步临界区"
      },
      "prompt": {
        "hu": "Egy `await` hívást tartalmazó token-frissítést kell kölcsönösen kizárni párhuzamos szálak között. Mit használsz?",
        "en": "You need mutual exclusion around an `await RefreshTokenAsync()` call. Which primitive works?",
        "zh": "需要对含 `await RefreshTokenAsync()` 的临界区加互斥保护，应选用什么？"
      },
      "options": [
        {
          "hu": "`SemaphoreSlim(1, 1)` + `await sem.WaitAsync(ct)` + `finally { sem.Release(); }`",
          "en": "`SemaphoreSlim(1, 1)` with `await sem.WaitAsync(ct)` and `finally { sem.Release(); }`",
          "zh": "`SemaphoreSlim(1, 1)` 配合 `await sem.WaitAsync(ct)` 与 `finally { sem.Release(); }`"
        },
        {
          "hu": "`lock (gate) { await RefreshTokenAsync(); }`",
          "en": "`lock (gate) { await RefreshTokenAsync(); }`",
          "zh": "`lock (gate) { await RefreshTokenAsync(); }`"
        },
        {
          "hu": "`volatile` kulcsszó",
          "en": "The `volatile` keyword",
          "zh": "`volatile` 关键字"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `lock` nem engedélyez `await`-et; aszinkron kizárásra a `SemaphoreSlim(1, 1)` való.",
        "en": "C# forbids `await` inside `lock`; `SemaphoreSlim(1, 1)` is the async-safe mutex.",
        "zh": "C# 禁止在 `lock` 内 `await`，异步互斥请使用 `SemaphoreSlim(1, 1)`。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: Több LLM szolgáltató támogatása",
        "en": "Agent Router #1: Multi-Provider LLM Architecture",
        "zh": "智能体路由 #1：多模型厂商架构"
      },
      "scenario": {
        "hu": "A .NET 9 alkalmazásnak OpenAI-t, Claude-ot és lokális Ollama-t is támogatnia kell egységes OTel nyomkövetéssel.",
        "en": "Your .NET 9 app must support OpenAI, Claude, and local Ollama with unified OpenTelemetry traces.",
        "zh": ".NET 9 应用需要统一支持 OpenAI、Claude 与本地 Ollama，并具备一致的 OpenTelemetry 追踪。"
      },
      "options": [
        {
          "hu": "`Microsoft.Extensions.AI` `IChatClient` + `.UseOpenTelemetry().UseFunctionInvocation()`",
          "en": "`Microsoft.Extensions.AI` `IChatClient` + `.UseOpenTelemetry().UseFunctionInvocation()`",
          "zh": "`Microsoft.Extensions.AI` `IChatClient` 叠加 `.UseOpenTelemetry().UseFunctionInvocation()`"
        },
        {
          "hu": "Három külön másolt üzleti szolgáltatás",
          "en": "Three copy-pasted business services",
          "zh": "复制粘贴三套业务服务"
        },
        {
          "hu": "Kézi `string` HTTP kérések DI nélkül",
          "en": "Manual raw string HTTP calls with no DI",
          "zh": "手写裸 HTTP 字符串且不用 DI"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az `IChatClient` 100%-osan leválasztja az üzleti logikát a modell-szolgáltatókról.",
        "en": "`IChatClient` cleanly decouples application logic from individual LLM vendors.",
        "zh": "`IChatClient` 将业务逻辑与具体模型供应商彻底解耦。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Gyors helyi vektor-keresés",
        "en": "Agent Router #2: Embedded Local Vector Search",
        "zh": "智能体路由 #2：嵌入式本地向量检索"
      },
      "scenario": {
        "hu": "Külső felhős vektor-DB nélkül kell 50 000 kódrészlet között koszinusz-keresést futtatni .NET 9-ben.",
        "en": "Search 50,000 code chunks by cosine similarity inside .NET 9 with no external vector database.",
        "zh": "无需外部云向量库，在 .NET 9 内对 5 万代码切片执行高速余弦检索。"
      },
      "options": [
        {
          "hu": "`System.Numerics.Tensors.TensorPrimitives.CosineSimilarity` hardveres SIMD gyorsítással",
          "en": "`System.Numerics.Tensors.TensorPrimitives.CosineSimilarity` with hardware SIMD",
          "zh": "使用硬件 SIMD 加速的 `TensorPrimitives.CosineSimilarity`"
        },
        {
          "hu": "Kézi `decimal` ciklus boxinggal",
          "en": "Boxed `decimal` loop",
          "zh": "装箱的 `decimal` 循环"
        },
        {
          "hu": "Minden kódszelet bemásolása a promptba",
          "en": "Paste all 50,000 chunks into the prompt",
          "zh": "把 5 万切片全粘贴进提示词"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A .NET 9 `TensorPrimitives` automatikusan kihasználja az AVX-512 / NEON SIMD regisztereket.",
        "en": "`TensorPrimitives` leverages AVX-512 / AVX2 / NEON natively in pure C#.",
        "zh": "`TensorPrimitives` 以纯 C# 原生调用硬件 SIMD 指令。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: Azonnali indulású CLI/MCP bináris",
        "en": "Agent Router #3: Instant-Start .NET MCP Binary",
        "zh": "智能体路由 #3：极速启动 .NET MCP 二进制"
      },
      "scenario": {
        "hu": "Egy C# MCP eszközt akarsz terjeszteni fejlesztőknek úgy, hogy ne kelljen .NET SDK-t telepíteniük és 20ms alatt induljon.",
        "en": "Ship a C# MCP tool to developers with ~15ms cold start and zero .NET runtime installation.",
        "zh": "向开发者分发 C# MCP 工具，要求约 15ms 冷启动且无需预装 .NET 运行时。"
      },
      "options": [
        {
          "hu": "`<PublishAot>true</PublishAot>` + `[JsonSerializable]` Source Generator",
          "en": "`<PublishAot>true</PublishAot>` + `[JsonSerializable]` Source Generator",
          "zh": "`<PublishAot>true</PublishAot>` 配合 `[JsonSerializable]` 源码生成"
        },
        {
          "hu": "Debug build zippelve",
          "en": "Zip the Debug folder",
          "zh": "直接打包 Debug 目录"
        },
        {
          "hu": "Reflexió-alapú JSON szerializálás",
          "en": "Heavy reflection JSON serialization",
          "zh": "重度反射 JSON 序列化"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A Native AOT egyetlen önálló natív binárist állít elő.",
        "en": "Native AOT produces a fast, standalone native executable.",
        "zh": "Native AOT 生成独立极速原生二进制文件。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #4: Cache-stampede megelőzése",
        "en": "Agent Router #4: Preventing LLM Cache Stampedes",
        "zh": "智能体路由 #4：防止大模型缓存击穿"
      },
      "scenario": {
        "hu": "Egy népszerű jelentés gyorsítótára egyszerre jár le 500 párhuzamos felhasználónál. Hogyan véded az LLM kvótát?",
        "en": "A hot summary expires while 500 users request it simultaneously. How do you protect LLM spend?",
        "zh": "热门摘要缓存过期瞬间涌入 500 并发请求，如何避免重复调用 500 次大模型？"
      },
      "options": [
        {
          "hu": ".NET 9 `HybridCache.GetOrCreateAsync`, amely összefogja az egyidejű kéréseket 1 LLM hívásra",
          "en": ".NET 9 `HybridCache.GetOrCreateAsync`, coalescing all 500 misses into 1 LLM call",
          "zh": "使用 .NET 9 `HybridCache.GetOrCreateAsync`，将 500 次未命中合并为 1 次回源"
        },
        {
          "hu": "500 külön LLM hívás indítása",
          "en": "Fire 500 duplicate LLM calls",
          "zh": "发起 500 次重复模型请求"
        },
        {
          "hu": "Cache kikapcsolása",
          "en": "Disable caching",
          "zh": "干脆关闭缓存"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Beépített stampede-védelem L1 + L2 cache rétegekkel.",
        "en": "Built-in stampede protection across L1 in-memory and L2 distributed cache.",
        "zh": "内置 L1+L2 双层防击穿保护。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP & Biztonság #1: `ILogger` a `stdout`-on",
        "en": "MCP & Safety #1: `ILogger` Breaking Stdio",
        "zh": "MCP 与安全 #1：`ILogger` 破坏 Stdio"
      },
      "prompt": {
        "hu": "A .NET MCP szervered induláskor `info: Microsoft.Hosting.Lifetime[0]` sort ír a `stdout`-ra és eltöri a JSON-RPC-t. Mi a javítás?",
        "en": "Your .NET MCP server prints `info: Microsoft.Hosting.Lifetime[0]` to `stdout`, breaking JSON-RPC. What fixes it?",
        "zh": ".NET MCP 服务器启动时向 `stdout` 打印了 `info: Microsoft.Hosting.Lifetime`，导致 JSON-RPC 崩溃，如何修复？"
      },
      "options": [
        {
          "hu": "`builder.Logging.AddConsole(o => o.LogToStandardErrorThreshold = LogLevel.Trace);`",
          "en": "`builder.Logging.AddConsole(o => o.LogToStandardErrorThreshold = LogLevel.Trace);`",
          "zh": "`builder.Logging.AddConsole(o => o.LogToStandardErrorThreshold = LogLevel.Trace);`"
        },
        {
          "hu": "`Console.WriteLine(\"READY\");`",
          "en": "`Console.WriteLine(\"READY\");`",
          "zh": "`Console.WriteLine(\"READY\");`"
        },
        {
          "hu": "XML-re váltani",
          "en": "Switch to XML",
          "zh": "改用 XML"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Így a .NET Generic Host összes naplója `stderr`-re irányul, `stdout` tiszta marad.",
        "en": "Routes all Generic Host and application logs strictly to `stderr`.",
        "zh": "将 Generic Host 与业务日志全部重定向至 `stderr`。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #2: SQL injekció EF Core-ban",
        "en": "MCP & Safety #2: EF Core SQL Injection",
        "zh": "MCP 与安全 #2：EF Core 防 SQL 注入"
      },
      "prompt": {
        "hu": "Melyik EF Core 9 lekérdezés biztonságos LLM-ből érkező `station` bemenetre?",
        "en": "Which EF Core 9 query is safe when `station` comes from an LLM tool argument?",
        "zh": "当 `station` 来自大模型工具参数时，哪条 EF Core 9 查询是安全的？"
      },
      "options": [
        {
          "hu": "`db.Readings.FromSql($\"SELECT * FROM Readings WHERE Name = {station}\")`",
          "en": "`db.Readings.FromSql($\"SELECT * FROM Readings WHERE Name = {station}\")`",
          "zh": "`db.Readings.FromSql($\"SELECT * FROM Readings WHERE Name = {station}\")`"
        },
        {
          "hu": "`db.Readings.FromSqlRaw($\"SELECT * FROM Readings WHERE Name = '{station}'\")`",
          "en": "`db.Readings.FromSqlRaw($\"SELECT * FROM Readings WHERE Name = '{station}'\")`",
          "zh": "`db.Readings.FromSqlRaw($\"SELECT * FROM Readings WHERE Name = '{station}'\")`"
        },
        {
          "hu": "`db.Database.ExecuteSqlRaw(\"DELETE \" + station)`",
          "en": "`db.Database.ExecuteSqlRaw(\"DELETE \" + station)`",
          "zh": "`db.Database.ExecuteSqlRaw(\"DELETE \" + station)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `FromSql` `FormattableString`-et fogad és automatikusan `@p0` paraméterré köti `station`-t.",
        "en": "`FromSql` accepts `FormattableString` and binds `station` safely as `@p0`.",
        "zh": "`FromSql` 接收 `FormattableString` 并自动安全绑定 `@p0` 参数。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #3: Időzítés-biztos API kulcs",
        "en": "MCP & Safety #3: Timing-Safe Key Check",
        "zh": "MCP 与安全 #3：恒定时间密钥校验"
      },
      "prompt": {
        "hu": "Hogyan hasonlíts össze egy bejövő HTTP MCP bearer tokent a várt titokkal .NET 9-ben?",
        "en": "How should you compare an incoming HTTP MCP bearer token against the expected secret in .NET 9?",
        "zh": "在 .NET 9 中如何安全比对 HTTP MCP 的 Bearer Token？"
      },
      "options": [
        {
          "hu": "`CryptographicOperations.FixedTimeEquals(aBytes, bBytes)`",
          "en": "`CryptographicOperations.FixedTimeEquals(aBytes, bBytes)`",
          "zh": "`CryptographicOperations.FixedTimeEquals(aBytes, bBytes)`"
        },
        {
          "hu": "`token == secret`",
          "en": "`token == secret`",
          "zh": "`token == secret`"
        },
        {
          "hu": "`token.Contains(secret)`",
          "en": "`token.Contains(secret)`",
          "zh": "`token.Contains(secret)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Állandó idejű összehasonlítással kizárja a timing-attack támadást.",
        "en": "Constant-time byte comparison eliminates timing side channels.",
        "zh": "恒定时间字节比对彻底消除计时侧信道风险。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #4: Hallucinált JSON kulcsok",
        "en": "MCP & Safety #4: Hallucinated JSON Keys",
        "zh": "MCP 与安全 #4：拒绝幻觉 JSON 键"
      },
      "prompt": {
        "hu": "Melyik `System.Text.Json` beállítás utasítja vissza az LLM által kitalált ismeretlen JSON mezőket?",
        "en": "Which `System.Text.Json` option rejects unknown JSON fields hallucinated by an LLM?",
        "zh": "哪项 `System.Text.Json` 配置可拒绝模型幻觉出的未知字段？"
      },
      "options": [
        {
          "hu": "`UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow`",
          "en": "`UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow`",
          "zh": "`UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow`"
        },
        {
          "hu": "`WriteIndented = true`",
          "en": "`WriteIndented = true`",
          "zh": "`WriteIndented = true`"
        },
        {
          "hu": "`AllowTrailingCommas = true`",
          "en": "`AllowTrailingCommas = true`",
          "zh": "`AllowTrailingCommas = true`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Azonnal visszajelzi az elírt vagy nem létező kulcsot a modellnek.",
        "en": "Rejects unexpected properties immediately so the model corrects its call.",
        "zh": "立即拒绝多余或拼错的键名，促使模型当场修正。"
      }
    }
  ]
};
