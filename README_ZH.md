[English](README.md) | **简体中文**

# AI Starter Kit for Flutter 🚀

> ### 🎮 [在线交互试玩 →](https://stephencolor.github.io/flutter-ai-starter-kit/#ai-chat)
>
> 下面这些界面的可点击 HTML 复刻：流式对话、代码卡片、工具调用、付费墙。不用安装、不用注册；语音套件与看板套件在同一页面，十款套件一页看完。

**一个 AI 对话 App 该有的全部界面，五屏做完** —— 引导页、登录、流式对话、订阅付费墙、设置；深浅双主题，中英运行中切换，零第三方依赖。

[![AI Starter Kit for Flutter —— 五屏总览](showcase/5-screens-overview.png)](https://stephencolor.gumroad.com/l/flutter-ai-starter-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit)

> 本仓库是产品展示页 —— 只放说明文档、商业许可和截图，**不含任何源代码**。完整 Flutter 工程（`lib/` 下 15 个 Dart 文件、4,598 行，1 个测试文件 33 项 widget 测试）作为付费套件出售。

| 渠道 | 价格 | 商品页 |
| --- | --- | --- |
| **Gumroad**（一次买断，含源码 ZIP） | **$1.90** | [stephencolor.gumroad.com/l/flutter-ai-starter-kit](https://stephencolor.gumroad.com/l/flutter-ai-starter-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit) |

引导页 → 登录 / 注册的完整走位，以及一次对话走到付费墙（流式回复 → 代码卡片 → 免费额度用完 → 唤起升级）：

| 引导页 → 登录 | 流式对话 → 付费墙 |
| --- | --- |
| ![引导页与登录](showcase/demo-onboarding-auth.gif) | ![对话与付费墙](showcase/demo-chat-paywall.gif) |

## 它解决什么问题

做 AI 类 App，最耗时间的往往不是模型，而是那些"必须有、但没人想再写一遍"的界面：引导页、登录、气泡、流式回复、代码块、模型选择、付费墙、月付年付切换、恢复购买、深色模式、两种语言。

这套模板把它们做成一份干净、可直接改的 Flutter 工程：

```
引导页 → 登录 → AI 工作台 → 付费墙 → 设置
```

视觉和交互按上架标准打磨过；**必须换成你自己后端**的地方只有三个，都在源码里标了注释，其余不用动。

## 五个页面

| 页面 | 你能拿到什么 |
| --- | --- |
| **引导页** `OnboardingScreen` | 3 屏滑动引导，每屏一张纯代码绘制的 App 预览图（不依赖图片资源），跳过 / 下一步 / 开始使用，圆点指示器跟着手指走，不是松手才跳 |
| **登录注册** `AuthScreen` | 登录 ↔ 注册切换带动画交接，邮箱 / 手机号切换，密码显隐，表单校验，Apple / Google / 微信入口；320 dp 窄屏 + 1.3 倍字号下依然不溢出 |
| **AI 工作台** `ChatScreen` | 提示词卡片、用户与 AI 气泡、**逐字流式回复**、带语言标签与一键复制的代码卡片、模型选择底部弹层、附件栏、清空对话、免费额度计量 |
| **付费墙** `PaywallScreen` | 渐变 Hero 区、月付 / 年付切换、**由价格算出来的** `最划算 · -45%` 角标、折合月价、免费版与 Pro 逐项对比、年付上的「开始 7 天免费试用」按钮、恢复购买、法务小字 |
| **设置** `SettingsScreen` | 头像与 Pro 徽章、主题三态（跟随系统 / 浅色 / 深色）、中英切换、恢复购买、退出登录、用户协议与隐私政策、版本信息 |

## 界面

| 引导页 | 登录 · 注册 | AI 对话 |
| --- | --- | --- |
| ![引导页](showcase/screen-1-onboarding.png) | ![登录注册](showcase/screen-2-auth.png) | ![AI 对话](showcase/screen-3-chat.png) |

| 订阅付费墙 | 设置 |
| --- | --- |
| ![付费墙](showcase/screen-4-paywall.png) | ![设置](showcase/screen-5-settings.png) |

> 截图是**中文界面** —— 套件本身中英双语、运行中可切换，演示价目也按人民币标（¥29.9 / 月、¥199 / 年，原价 ¥358.8），`-45%` 就是从这里算出来的。截图不是图片编辑器里拼的，全部由真实组件渲染。

## 套件内容

| 模块 | 作用 |
| --- | --- |
| `AppState` | `ChangeNotifier`，只装三样东西：主题模式、语言、Pro 权益 |
| `AppScope` | 挂在 `MaterialApp` 之上的 `InheritedNotifier`，配 `context.app` / `context.strings` 两个扩展 —— 页面里直接写 `context.app.isPro`、`context.strings.chatTitle`，不需要任何状态管理库 |
| `AppStrings` | 所有面向用户的文案集中在一个带类型的类里，中英两套，运行中切换，不重启、不写两份界面 |
| `AppTheme` | 从一个种子色（`AppColors.brand`）派生的 Material 3 双主题 `light()` / `dark()`，外加 `systemOverlayStyle(brightness)`，让没有 AppBar 的页面状态栏字色也读得清 |
| `GradientButton` | 渐变胶囊主按钮；文案与图标切换时是淡入淡出，不会「下一步 → 开始使用」硬跳一下 |
| `MessageBubble` | 用户渐变气泡、AI 卡片、首个 token 之前的打字点、可复制的代码卡片 |
| `PlanCard` | 单个可选方案行：单选圆点、价格、折合月价备注、角标 |
| `SubscriptionPlan` | 方案模型：`priceLabel` 会去掉多余的 `.0`（`¥29`，不是 `¥29.0`），另有 `savingsPercent`、`perMonthPrice`，以及 `demoPlans` / `planForCycle()` |
| `sequentialFadeTransition` | 给 `AnimatedSwitcher` 用的过渡：前半程把旧文案淡出、后半程淡入新文案，两个不同的词不会叠在一起糊成一团 |

## 变现闭环

```
发一条消息        → 免费额度减一（初始 5 条）
最后一条用完      → 付费墙自动弹出
点「开始 7 天免费试用」→ 你的支付 SDK
商店确认          → context.app.setPro(true)，全站 PRO 徽章点亮
```

发送同时也是输入手势的结束，所以键盘立刻落下；视口随之变化时对话流始终贴着底部；点空白处、拖动列表、打开模型弹层，键盘也都是平滑收起。

## 付费墙上的数字是算出来的

`savingsPercent` 就是 `(originalPrice - price) / originalPrice` 四舍五入；没有可比对象时角标只显示「最划算」，不显示百分比 —— 没填原价、原价比售价还低、或者算下来舍入为 0，都不会出现 `-0%`。不存在三次改价之后还留在界面上的手打 `-40%`。

```dart
const List<SubscriptionPlan> demoPlans = <SubscriptionPlan>[
  SubscriptionPlan(cycle: BillingCycle.monthly, price: 29.9),
  SubscriptionPlan(
    cycle: BillingCycle.annual,
    price: 199,            // ¥199 / 年 …
    originalPrice: 358.8,  // … 对照 ¥358.8 → savingsPercent == 45
  ),
];
```

## 快速开始

```bash
flutter create my_app
cd my_app
# 把 lib/ 与 pubspec.yaml 放进去，然后：
flutter run   # 引导页 → 对话 → 付费墙，不用 Key，不用联网
```

演示 App 的根就是 `lib/main.dart`，故意写得很短：

```dart
final AppState state = AppState();   // 主题、语言、Pro

AnimatedBuilder(
  animation: state,
  builder: (BuildContext context, Widget? child) => AppScope(
    state: state,
    child: MaterialApp(
      theme: AppTheme.light(),
      darkTheme: AppTheme.dark(),
      themeMode: state.themeMode,
      locale: state.locale,
      home: const OnboardingScreen(),
    ),
  ),
);
```

## 接入你自己的后端

只有三个演示桩，源码里都标了注释，其余不用改。

| 位置 | 现在的演示实现 | 换成什么 |
| --- | --- | --- |
| `AuthScreen` | 表单校验 + 一条「演示环境」提示 | Firebase Auth、Supabase、你自己的 API |
| `ChatScreen._streamReply` | `Timer.periodic(22 ms)` 逐字符追加，结束后挂上代码卡片 | 你的 SSE / 流式 HTTP 响应 |
| `PaywallScreen._purchase` | `context.app.setPro(true)` | RevenueCat、StoreKit、Google Play Billing、微信支付 —— 只在商店确认之后解锁 |

```dart
// 成为 Pro 后付费墙以 true 出栈
context.app.setPro(true);
Navigator.of(context).pop(true);
```

```dart
// 流式：到达什么就追加什么，保持同一个 ChatMessage 实例，
// 流结束时把 isStreaming 置回 false
final ChatMessage reply = _messages.last;
reply.append(chunk);
setState(() {});
```

`AppState` 也可以换成你自己的状态方案：保持公开的 getter / setter，页面一行都不用改。

## 质量基线与实测数据

- **33 项 widget 测试，单个测试文件**（`test/smoke_test.dart`），`flutter test` 全部通过。覆盖主链路（引导 → 登录 → 对话 → 付费墙解锁 Pro）、流式回复与代码卡片、运行中切语言、登录页与引导页指示器的切换动画、320 / 360 / 430 dp 无溢出、320dp 下 1.3× 到 3.0× 字号、邮箱 / 手机号切换会清除另一方式的旧校验错误、宽屏、两种主题下的状态栏字色，以及每一条键盘收起路径（发送按钮、键盘发送键、点空白处、拖列表、开模型弹层）
- `flutter analyze`：**0 issues**（Flutter 3.50.0 / Dart 3.14.0）
- **没有第三方包**：状态用 `ChangeNotifier` + `InheritedNotifier`，唯一的 pub 依赖是 `intl`，由 SDK 自带的 `flutter_localizations` 锁定。没有 provider、bloc、getx、`google_fonts` 或 UI 套件，所以 `flutter pub get` 不会漂移
- 15 个 Dart 文件、约 4,600 行：五个页面 + 模型、主题、文案、状态层与四个复用组件

## 环境要求

- Flutter 3.22+（实测 3.50）· Dart 3.4+
- 不含 `android/` `ios/`：在工程里跑一次 `flutter create .`，然后保留 `lib/` 与 `pubspec.yaml`
- 演示不需要 API Key、不需要网络、不需要 IAP 沙盒

## 商业授权

商业许可：一位开发者一份许可，可用于无数量限制的自营 App、客户项目与闭源修改，无需署名；不得转售或再分发源码。完整条款见 `LICENSE-COMMERCIAL.md`。

## 常见问题

**要看到它跑起来，得先有 Firebase、RevenueCat 或某个模型的服务吗？**
不用。演示完全离线：登录给一条提示，回复由定时器写出来，购买在本地解锁。真正要改的就是上面那三个位置。

**能用在客户项目里吗？**
能。一位开发者一份许可，客户拿到的是应用本身，不是套件源码。

**年付的折扣是写死的吗？**
不是。它由 `savingsPercent` 从 `price` 和 `originalPrice` 算出来；没有真实优惠时百分比角标会消失，只留「最划算」。

**截图里为什么是人民币价格？**
演示价目是中文优先的（¥29.9 / ¥199），App 本身中英双语、运行中可切换。改 `demoPlans` 和 `AppStrings`，价格和文案就一起换掉。

## 链接

- Gumroad：https://stephencolor.gumroad.com/l/flutter-ai-starter-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit
- 商店主页：https://stephencolor.gumroad.com?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit
- 同系列：
  - VoiceMode Kit —— 全屏语音助手界面：[GitHub](https://github.com/StephenColor/flutter-voice-mode-kit) · [Gumroad](https://stephencolor.gumroad.com/l/flutter-voice-mode-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit)
  - StreamKit —— AI 对话的流式 Markdown 渲染：[GitHub](https://github.com/StephenColor/flutter-streaming-markdown-kit) · [Gumroad](https://stephencolor.gumroad.com/l/flutter-streaming-markdown-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit)
  - PaywallFlow Kit —— 六套付费墙模板：[GitHub](https://github.com/StephenColor/flutter-paywall-flow-kit) · [Gumroad](https://stephencolor.gumroad.com/l/flutter-paywall-flow-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit)
- 开发手记：https://dev.to/stephencolor/building-a-streaming-ai-chat-app-in-flutter-with-zero-state-management-dependencies-33g2

## 已验证测试与已修 Bug 日志

- **测试套件 —— 33 项测试：通过 33、跳过 0、失败 0。** `flutter analyze`：0 问题（Flutter 3.50.0 / Dart 3.14.0）。
- **测试全绿之后才抓出并修掉的真 Bug：2 个** —— 表单状态 · 布局溢出。
- **Bug 日志摘录（据审计记录译出）：**

> 邮箱校验报错后切到手机号标签页，输入框被清空，但“Enter a valid email”仍留在屏幕上。另有四处行在 320 dp、2.2× 字号下溢出：引导页标题、登录方式切换、“or continue with”、对话模型标签。

以上数字与公开的 [2026 归档站](https://stephencolor.github.io/ios-flutter-2026-archive/) 一致：十款 Flutter 套件合计 1,731 项测试、20 个真 Bug（2026 年 12 月审计）。

## 已知局限 / 不在范围内

- **本仓库是展示页，不是商品本身。** 这里只有 README、授权与截图；完整 Flutter 工程 —— 15 个 Dart 文件、约 4,600 行、33 个 widget 测试 —— 在付费压缩包里。本仓没有任何 `.dart` 文件。
- **技术栈与要求：** Flutter 3.22+（在 3.50 上验证）· Dart 3.4+；唯一的 pub 依赖是 `intl`，由 SDK 自带的 `flutter_localizations` 固定 —— 没有 provider、bloc、getx、`google_fonts` 或 UI 套件。
- **三处演示桩按设计就是本地实现。** 登录只弹「仅演示」提示；`ChatScreen._streamReply` 用 `Timer.periodic(22 ms)` 写出回复；`PaywallScreen._purchase` 直接调用 `context.app.setPro(true)`。Firebase Auth、RevenueCat、StoreKit / Play Billing 以及任何 AI 服务都不包含 —— 这三处换掉即可。
- **不含 `android/` 与 `ios/` 目录：** 在工程里跑 `flutter create .`，保留 `lib/` 与 `pubspec.yaml`。
- **演示价目以人民币为准**（¥29.9 / 月、¥199 / 年，对照 ¥358.8 原价），截图是中文界面；换市场改 `demoPlans` 与 `AppStrings`。
- **聊天状态只存在内存里** —— 唯一依赖是 `intl`；聊天记录持久化、账号与服务端都要你自己加。

## 购买前须知（FAQ）

**压缩包里有什么？买之前能先试用吗？**
Gumroad 压缩包里是完整 Flutter 工程 —— 15 个 Dart 文件与 33 个 widget 测试 —— 外加 `CHANGELOG.md`、README 和商业授权。买前可以先[点开在线演示](https://stephencolor.github.io/flutter-ai-starter-kit/#ai-chat)：流式对话、代码卡片、工具调用与付费墙都用 HTML 复刻，无需安装。

**拿到的是什么授权？能用在客户项目里吗？**
商业授权，一位开发者一份许可：可用于无数量限制的自营 App、客户项目与闭源修改，无需署名；不得转售或再分发源码。完整条款见 `LICENSE-COMMERCIAL.md`。

**退款、支付方式和全家桶怎么算？**
30 天退款保证 —— 回复 Gumroad 收据即可退款。Gumroad 结账目前仅支持银行卡付款，结账页不提供 PayPal。也可以看 [Flutter Production Suite 全家桶](https://stephencolor.gumroad.com/l/flutter-production-suite?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit)：十款一起 **$14.90**（单买合计 $19.00）。

---

## Flutter Production Suite 全家桶

十款零依赖 Flutter 套件，合计 1,731 项测试。本仓是其中之一——[10-in-1 全家桶](https://stephencolor.gumroad.com/l/flutter-production-suite?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit) 一次拿到全部十款，**$14.90**，逐款单买则要 $19.00。

<p align="center">
  <a href="https://stephencolor.gumroad.com/l/flutter-production-suite?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit">
    <img src="showcase/series-cover-1280x720.png" alt="Flutter Production Suite 十款套件" width="880">
  </a>
</p>

| # | 套件 | 它解决什么 |
|---|------|-----------|
| 01 | **AI Starter Kit**（本套件） | 流式 AI 对话 + 订阅付费墙 |
| 02 | [VoiceMode Kit](https://github.com/StephenColor/flutter-voice-mode-kit) | 全屏语音助手：波形、聆听与打断 |
| 03 | [StreamKit](https://github.com/StephenColor/flutter-streaming-markdown-kit) | 流式 Markdown 聊天界面：代码块与工具调用卡片 |
| 04 | [PaywallFlow Kit](https://github.com/StephenColor/flutter-paywall-flow-kit) | 六套付费墙与试用漏斗，共用一套购买状态机 |
| 05 | [SyncSpool Kit](https://github.com/StephenColor/flutter-syncspool-kit) | 离线优先同步队列与同步状态 UI |
| 06 | [FirstRun Kit](https://github.com/StephenColor/flutter-firstrun-kit) | 首启引导、权限预热与聚光灯导览 |
| 07 | [FormCraft Kit](https://github.com/StephenColor/flutter-formcraft-kit) | 多步向导表单：异步校验、分支与草稿续填 |
| 08 | [PaletteKit](https://github.com/StephenColor/flutter-palette-kit) | 命令面板：模糊搜索、排序与标签分面 |
| 09 | [SlotForge Kit](https://github.com/StephenColor/flutter-slotforge-kit) | 预约时段、日程与跨时区墙钟时间 |
| 10 | [BoardForge Kit](https://github.com/StephenColor/flutter-boardforge-kit) | 看板引擎：分数排序键、WIP 上限、批量撤销 |

每个仓库的授权一致：可用于任意数量的 App、可修改、可闭源发布。购买全家桶拿到的是同样的十个包，
外加一份总览 README 和一个列明每款版本与测试数的清单。
