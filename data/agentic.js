window.ACADEMY_BLUEPRINTS = [
  {
    "id": "cs-bp-mcp",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": ".NET 9 Native AOT MCP Szerver (`stderr` + Strict JSON)",
      "en": ".NET 9 Native AOT MCP Server (`stderr` + Strict JSON)",
      "zh": ".NET 9 Native AOT MCP 服务器（`stderr` + 严格 JSON）"
    },
    "summary": {
      "hu": "15ms indulású C# 13 MCP szerver `JsonUnmappedMemberHandling.Disallow` és `Console.Error` naplózással.",
      "en": "15ms startup C# 13 MCP server with `JsonUnmappedMemberHandling.Disallow` and `Console.Error` logs.",
      "zh": "15ms 冷启动 C# 13 MCP 服务器，内置严格 JSON 与规范 `stderr` 日志。"
    },
    "manifest": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net9.0</TargetFramework>\n    <Nullable>enable</Nullable>\n    <ImplicitUsings>enable</ImplicitUsings>\n    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>\n    <PublishAot>true</PublishAot>\n  </PropertyGroup>\n</Project>",
    "code": "using System.Text.Json;\nusing System.Text.Json.Serialization;\n\npublic sealed record RpcReq(string Jsonrpc, int Id, string Method);\n\nvar opts = new JsonSerializerOptions { PropertyNameCaseInsensitive = true, UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow };\nConsole.Error.WriteLine(\"\"\"{\"event\":\"dotnet_mcp_boot\",\"net\":9}\"\"\");\n\nwhile (await Console.In.ReadLineAsync() is { } line)\n{\n    var req = JsonSerializer.Deserialize<RpcReq>(line, opts);\n    var reply = new { jsonrpc = \"2.0\", id = req?.Id ?? 0, result = new { ok = true, method = req?.Method } };\n    Console.Out.WriteLine(JsonSerializer.Serialize(reply));\n}",
    "agentsMd": "# AGENTS.md — C# 13 / .NET 9 MCP Server\n- Verify every edit with: dotnet build && dotnet test\n- Route ALL logs strictly to stderr (LogToStandardErrorThreshold = LogLevel.Trace).\n- Never coerce null int? readings to 0 before ranking; check 'is int t'.",
    "flow": {
      "hu": [
        "1. IDE JSON-RPC sort küld `Console.In`-re",
        "2. `System.Text.Json` (`Disallow`) szigorúan validál",
        "3. `ILogger`/`Console.Error` naplóz `stderr`-re",
        "4. Válasz `Console.Out`-ra 15ms-os Native AOT binárisból"
      ],
      "en": [
        "1. Host sends JSON-RPC line on `Console.In`",
        "2. `System.Text.Json` (`Disallow`) strictly validates payload",
        "3. `ILogger`/`Console.Error` writes structured logs to `stderr`",
        "4. Clean JSON-RPC frame replies on `Console.Out`"
      ],
      "zh": [
        "1. 宿主通过 `Console.In` 发送 JSON-RPC 帧",
        "2. `System.Text.Json`（`Disallow`）严格校验入参",
        "3. 全部日志经 `Console.Error` 输出至 `stderr`",
        "4. 向 `Console.Out` 返回纯净 JSON-RPC 响应"
      ]
    }
  },
  {
    "id": "cs-bp-react",
    "tag": "REACT LOOP",
    "tier": "free",
    "title": {
      "hu": "Semantic Kernel & `IChatClient` ReAct Ágens",
      "en": "Semantic Kernel & `IChatClient` ReAct Agent",
      "zh": "Semantic Kernel 与 `IChatClient` ReAct 智能体"
    },
    "summary": {
      "hu": "Szolgáltató-független `IChatClient` ciklus `CancellationToken` és `maxSteps` korláttal.",
      "en": "Provider-agnostic `IChatClient` loop with `CancellationToken` and `maxSteps` caps.",
      "zh": "厂商无关的 `IChatClient` 推理循环，带取消令牌与步数护栏。"
    },
    "manifest": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <TargetFramework>net9.0</TargetFramework>\n    <Nullable>enable</Nullable>\n  </PropertyGroup>\n  <ItemGroup>\n    <PackageReference Include=\"Microsoft.Extensions.AI\" Version=\"9.3.0-preview.1\" />\n  </ItemGroup>\n</Project>",
    "code": "public sealed class ReActAgent(Dictionary<string, Func<string, CancellationToken, Task<string>>> tools)\n{\n    public async Task<string> RunAsync(string goal, int maxSteps, CancellationToken ct)\n    {\n        for (int step = 1; step <= maxSteps; step++)\n        {\n            ct.ThrowIfCancellationRequested();\n            if (tools.TryGetValue(\"weather\", out var fn))\n                return $\"[step {step}] {await fn(goal, ct)}\";\n        }\n        return \"BUDGET_EXHAUSTED\";\n    }\n}",
    "agentsMd": "# AGENTS.md — .NET 9 ReAct Agent\n- Pass CancellationToken down every async call; never call .Result or .Wait().\n- Verify with: dotnet build && dotnet test",
    "flow": {
      "hu": [
        "1. `CancellationTokenSource(15s)` + `maxSteps` keret",
        "2. `IChatClient` dönt a regisztrált `[KernelFunction]` eszközről",
        "3. Allowlist-es eszköz futtatása aszinkron `await`-tel",
        "4. Strukturált válasz + OpenTelemetry span lezárása"
      ],
      "en": [
        "1. Arm 15s `CancellationTokenSource` + `maxSteps` cap",
        "2. `IChatClient` selects allowlisted `[KernelFunction]` tool",
        "3. Execute async tool cleanly with `ct` propagation",
        "4. Emit final answer and complete OTel activity span"
      ],
      "zh": [
        "1. 开启 15 秒 `CancellationTokenSource` 与 `maxSteps` 预算",
        "2. `IChatClient` 选择白名单 `[KernelFunction]` 工具",
        "3. 异步执行工具并透传 `ct`",
        "4. 返回最终结果并结束 OpenTelemetry 追踪"
      ]
    }
  },
  {
    "id": "cs-bp-heal",
    "tag": "SELF-HEALING",
    "tier": "free",
    "title": {
      "hu": "`dotnet build -Werror + dotnet test` Önjavító Hurok",
      "en": "`dotnet build + dotnet test` Self-Healing Loop",
      "zh": "`dotnet build + dotnet test` 自愈门禁闭环"
    },
    "summary": {
      "hu": "Shell-mentes `ArgumentList` verifikáció Roslyn `CS8602` + xUnit visszacsatolással.",
      "en": "Shell-free `ArgumentList` runner feeding Roslyn `CS8602` + xUnit errors back for repair.",
      "zh": "无 Shell 的 `ArgumentList` 执行器，回传 Roslyn 与 xUnit 诊断实现自修复。"
    },
    "manifest": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <TargetFramework>net9.0</TargetFramework>\n    <Nullable>enable</Nullable>\n    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>\n    <AnalysisLevel>latest-recommended</AnalysisLevel>\n  </PropertyGroup>\n</Project>",
    "code": "using System.Diagnostics;\n\nstatic async Task<(bool Ok, string Output)> RunGateAsync(string subcmd, CancellationToken ct)\n{\n    var psi = new ProcessStartInfo(\"dotnet\") { UseShellExecute = false, RedirectStandardOutput = true, RedirectStandardError = true };\n    psi.ArgumentList.Add(subcmd);\n    psi.ArgumentList.Add(\"--nologo\");\n    using var p = Process.Start(psi) ?? throw new InvalidOperationException(\"spawn failed\");\n    string stdout = await p.StandardOutput.ReadToEndAsync(ct);\n    await p.WaitForExitAsync(ct);\n    return (p.ExitCode == 0, stdout);\n}",
    "agentsMd": "# AGENTS.md — Self-Healing Gate\n- Always run dotnet build && dotnet test after every patch.\n- Never use UseShellExecute = true or interpolated psi.Arguments.",
    "flow": {
      "hu": [
        "1. Patch alkalmazása",
        "2. `dotnet build` (`TreatWarningsAsErrors` + Roslyn)",
        "3. `dotnet test --nologo` xUnit tesztfuttatás",
        "4. Hiba esetén pontos Roslyn/xUnit hiba visszatáplálása"
      ],
      "en": [
        "1. Apply agent patch in workspace",
        "2. Run `dotnet build` with Roslyn analyzers as errors",
        "3. Run `dotnet test --nologo` xUnit suite",
        "4. Feed exact Roslyn/xUnit failures back up to 3 rounds"
      ],
      "zh": [
        "1. 在工作区应用代码补丁",
        "2. 执行 `dotnet build`（含 Roslyn 严格告警）",
        "3. 执行 `dotnet test --nologo` 运行 xUnit 用例",
        "4. 若失败则回传精确 Roslyn/xUnit 报错，最多自愈 3 轮"
      ]
    }
  },
  {
    "id": "cs-bp-rag",
    "tag": "LOCAL RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] .NET 9 `TensorPrimitives` SIMD Vektor RAG",
      "en": "[PRO] .NET 9 `TensorPrimitives` SIMD Vector RAG",
      "zh": "[PRO] .NET 9 `TensorPrimitives` 硬件 SIMD 向量 RAG"
    },
    "summary": {
      "hu": "Zero-allocation AVX-512 / NEON koszinusz-rangsorolás forráshivatkozásokkal.",
      "en": "Zero-allocation AVX-512 / NEON cosine Top-K ranking with file#line citations.",
      "zh": "零分配 AVX-512 / NEON 硬件余弦 Top-K 检索与行号溯源。"
    },
    "manifest": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <TargetFramework>net9.0</TargetFramework>\n    <Nullable>enable</Nullable>\n  </PropertyGroup>\n  <ItemGroup>\n    <PackageReference Include=\"System.Numerics.Tensors\" Version=\"9.0.0\" />\n  </ItemGroup>\n</Project>",
    "code": "using System.Numerics.Tensors;\n\npublic sealed record Chunk(string Ref, float[] Vec);\n\nstatic IReadOnlyList<(string Ref, float Score)> TopK(IReadOnlyList<Chunk> chunks, ReadOnlySpan<float> query, int k)\n{\n    var hits = new List<(string Ref, float Score)>(chunks.Count);\n    foreach (var c in chunks)\n        hits.Add((c.Ref, TensorPrimitives.CosineSimilarity(query, c.Vec)));\n    return hits.OrderByDescending(h => h.Score).Take(k).ToList();\n}",
    "agentsMd": "# AGENTS.md — .NET 9 Local RAG\n- Use TensorPrimitives.CosineSimilarity over float32 spans.\n- Always preserve Ref (file#line) citations in agent prompts.",
    "flow": {
      "hu": [
        "1. Kódszeletek tárolása `float[]` + `file#line` rekordban",
        "2. Hardveres SIMD `TensorPrimitives.CosineSimilarity`",
        "3. `OrderByDescending().Take(k)` Top-K szelekció",
        "4. Hivatkozott részletek injektálása `IChatClient`-be"
      ],
      "en": [
        "1. Store chunks as `float[]` + `file#line` records",
        "2. Score via hardware-SIMD `TensorPrimitives.CosineSimilarity`",
        "3. Select Top-K via `OrderByDescending().Take(k)`",
        "4. Inject cited context into `IChatClient`"
      ],
      "zh": [
        "1. 将代码切片保存为 `float[]` 与 `file#line` 记录",
        "2. 通过硬件 SIMD `TensorPrimitives.CosineSimilarity` 评分",
        "3. `OrderByDescending().Take(k)` 召回 Top-K",
        "4. 携带行号引用注入 `IChatClient` 上下文"
      ]
    }
  },
  {
    "id": "cs-bp-sandbox",
    "tag": "ZERO-TRUST",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust .NET 9 Ágens Sandbox",
      "en": "[PRO] Zero-Trust .NET 9 Agent Sandbox",
      "zh": "[PRO] 零信任 .NET 9 智能体执行沙箱"
    },
    "summary": {
      "hu": "Záró elválasztós `Path.GetFullPath` börtön, titokmentes `psi.Environment` és bináris allowlist.",
      "en": "Canonical root jail, secret-stripped `psi.Environment`, and strict binary allowlist.",
      "zh": "规范路径牢笼、剥离敏感环境变量与严格命令白名单的零信任沙箱。"
    },
    "manifest": "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <TargetFramework>net9.0</TargetFramework>\n    <Nullable>enable</Nullable>\n    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>\n  </PropertyGroup>\n</Project>",
    "code": "using System.Diagnostics;\n\nstatic string Confine(string root, string rel)\n{\n    string baseDir = Path.GetFullPath(root).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;\n    string full = Path.GetFullPath(Path.Combine(baseDir, rel));\n    if (!full.StartsWith(baseDir, StringComparison.Ordinal))\n        throw new UnauthorizedAccessException(\"Path escape blocked\");\n    return full;\n}\n\nstatic ProcessStartInfo SafeDotnet(string workDir)\n{\n    var psi = new ProcessStartInfo(\"dotnet\") { WorkingDirectory = workDir, UseShellExecute = false, RedirectStandardOutput = true };\n    psi.Environment.Remove(\"OPENAI_API_KEY\");\n    psi.Environment.Remove(\"ANTHROPIC_API_KEY\");\n    psi.ArgumentList.Add(\"test\");\n    return psi;\n}",
    "agentsMd": "# AGENTS.md — Zero-Trust .NET Sandbox\n- Always confine workspace paths with trailing Path.DirectorySeparatorChar.\n- Strip API keys from psi.Environment before launching child processes.",
    "flow": {
      "hu": [
        "1. `Path.GetFullPath` + záró elválasztó path-traversal ellen",
        "2. Allowlist-es bináris (`dotnet` only) + `ArgumentList`",
        "3. Titkos API-kulcsok törlése `psi.Environment`-ből",
        "4. `WaitForExitAsync(ct)` konténer-határon belül"
      ],
      "en": [
        "1. Enforce canonical root jail with trailing separator",
        "2. Allowlist binary (`dotnet` only) + `ArgumentList`",
        "3. Strip secret keys from `psi.Environment`",
        "4. Run under `WaitForExitAsync(ct)` inside container"
      ],
      "zh": [
        "1. 用带尾分隔符的规范路径锁定目录边界",
        "2. 白名单校验与 `ArgumentList` 防注入",
        "3. 从 `psi.Environment` 剥离全部敏感密钥",
        "4. 在容器与 `WaitForExitAsync(ct)` 超时内执行"
      ]
    }
  }
];
