**English** | [简体中文](README_ZH.md)

# AI Starter Kit for Flutter 🚀

> ### 🎮 [Try the interactive live demo →](https://stephencolor.github.io/flutter-ai-starter-kit/#ai-chat)
>
> A clickable HTML recreation of the screens below — streaming chat, a code card, a tool call and the paywall. No install, no signup: the voice and kanban kits are on the same page, together with all ten kits.

**The whole surface of an AI chat app in five screens — onboarding, auth, streaming chat, subscription paywall, settings — light and dark, Chinese and English at runtime, no third-party dependencies.**

[![AI Starter Kit — five screens](showcase/5-screens-overview.png)](https://stephencolor.gumroad.com/l/flutter-ai-starter-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit)

> This repository is the product page. It contains the README, the commercial
> licence and the screenshots, not the source. The full Flutter project — 15
> Dart files, 33 widget tests — is sold under a commercial licence:

| Store | Price | Listing |
| --- | --- | --- |
| **Gumroad** (one-time purchase, source ZIP included) | **$1.90** | [stephencolor.gumroad.com/l/flutter-ai-starter-kit](https://stephencolor.gumroad.com/l/flutter-ai-starter-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit) |

One onboarding flow, end to end (onboarding → sign in / sign up), and one chat
turn into the paywall (streaming reply → code card → free quota runs out →
upgrade):

| Onboarding → auth | Streaming chat → paywall |
| --- | --- |
| ![Onboarding and auth](showcase/demo-onboarding-auth.gif) | ![Chat and paywall](showcase/demo-chat-paywall.gif) |

## What it is

Building an AI app, the model is rarely the slow part. The slow part is the
screens that every AI app must have and nobody wants to write again: the
onboarding, the login, the bubbles, the streaming reply, the code block, the
model picker, the paywall, the monthly/yearly switch, restore purchase, dark
mode, two languages.

AI Starter Kit is those five screens as one clean Flutter project:

```
onboarding → auth → chat workspace → paywall → settings
```

The visuals and interactions are finished to store-review standard, and the
parts that must become *your* backend are three clearly marked demo stubs —
nothing else.

## The five screens

| Screen | What it gives you |
| --- | --- |
| **Onboarding** (`OnboardingScreen`) | Three swipeable pages, each with an app preview drawn in code (no image assets), skip / next / get started, and page dots that track the drag instead of snapping after it |
| **Auth** (`AuthScreen`) | Sign in ↔ sign up switch with an animated handover, email / phone toggle, password visibility, form validation, Apple / Google / WeChat entry points — no overflow on a 320 dp phone at 1.3× text |
| **Chat workspace** (`ChatScreen`) | Prompt chips, user and assistant bubbles, **token-by-token streaming reply**, a code card with a language label and one-tap copy, model picker sheet, attachment bar, clear conversation, free-quota meter |
| **Paywall** (`PaywallScreen`) | Gradient hero, monthly / yearly switch, a `Best value · -45%` badge **computed from the prices**, per-month equivalent, free-vs-Pro comparison, "Start 7-day free trial" on the yearly plan, restore purchase, legal footnote |
| **Settings** (`SettingsScreen`) | Avatar and Pro badge, three-state theme (system / light / dark), Chinese / English switch, restore purchase, sign out, terms and version |

## Screens

| Onboarding | Auth | Chat |
| --- | --- | --- |
| ![Onboarding](showcase/screen-1-onboarding.png) | ![Auth](showcase/screen-2-auth.png) | ![Chat](showcase/screen-3-chat.png) |

| Paywall | Settings |
| --- | --- |
| ![Paywall](showcase/screen-4-paywall.png) | ![Settings](showcase/screen-5-settings.png) |

> The screenshots show the **Chinese** locale — the kit ships Chinese and
> English, and the demo catalogue is priced in ¥ (¥29.9 / month, ¥199 / year
> against a ¥358.8 reference), which is where the −45% badge comes from. Nothing
> in the screenshots is mocked up in an image editor; they are rendered from the
> real widgets.

## What's in the box

| Piece | What it does |
| --- | --- |
| `AppState` | `ChangeNotifier` holding exactly three things: theme mode, language, Pro entitlement |
| `AppScope` | `InheritedNotifier` above `MaterialApp`, plus the `context.app` / `context.strings` extensions, so a screen reads `context.app.isPro` and `context.strings.chatTitle` with no state-management package |
| `AppStrings` | Every user-facing string in one typed class, in Chinese and English, switchable while the app runs — no restart, no duplicated screen files |
| `AppTheme` | Material 3 themes built from one seed colour (`AppColors.brand`), `light()` / `dark()`, plus `systemOverlayStyle(brightness)` so status-bar icons stay readable on screens without an AppBar |
| `GradientButton` | The gradient pill CTA, with a label/icon handover that fades instead of popping (`下一步` → `开始使用`) |
| `MessageBubble` | User gradient bubble, assistant card, typing dots before the first token, code card with copy |
| `PlanCard` | One selectable plan row — radio dot, price, per-month note, corner badge |
| `SubscriptionPlan` | Plan model: `priceLabel` drops a trailing `.0` (`¥29`, not `¥29.0`), `savingsPercent`, `perMonthPrice`, and `demoPlans` / `planForCycle()` |
| `sequentialFadeTransition` | `AnimatedSwitcher` transition that fades the old string out in the first half and the new one in during the second, so two different words are never drawn on top of each other |

## The conversion loop

```
a message is sent        → free quota drops by one (starts at 5)
the last one is used     → the paywall opens by itself
"Start 7-day free trial" → your payment SDK
the store confirms       → context.app.setPro(true) → every PRO badge lights up
```

Sending is also the end of the composing gesture, so the keyboard drops
immediately, the feed stays pinned to the bottom while the viewport resizes, and
opening the model sheet, tapping blank space or dragging the list all dismiss it
the same way.

## What the paywall claims, it computes

`SubscriptionPlan.savingsPercent` is `(originalPrice - price) / originalPrice`,
rounded, and the badge falls back to a plain `Best value` when there is nothing
to compare — no `originalPrice`, a reference price below the plan price, or a
saving that rounds to zero. No hand-typed `-40%` that stayed behind after the
third price change.

```dart
const List<SubscriptionPlan> demoPlans = <SubscriptionPlan>[
  SubscriptionPlan(cycle: BillingCycle.monthly, price: 29.9),
  SubscriptionPlan(
    cycle: BillingCycle.annual,
    price: 199,            // ¥199 / year …
    originalPrice: 358.8,  // … against ¥358.8 → savingsPercent == 45
  ),
];
```

## Quick start

```bash
flutter create my_app
cd my_app
# drop lib/ and pubspec.yaml in, then:
flutter run   # onboarding → chat → paywall, no key, no network
```

The demo root is `lib/main.dart`, and it is small on purpose:

```dart
final AppState state = AppState();   // theme, language, Pro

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

## Wiring your own backend

Three stubs, each marked in the source, and nothing else to change.

| Where | Demo today | What you replace it with |
| --- | --- | --- |
| `AuthScreen` | Validation plus a "demo only" toast | Firebase Auth, Supabase, your API |
| `ChatScreen._streamReply` | A `Timer.periodic(22 ms)` appending runes, then attaching a code snippet | Your SSE / streaming HTTP response |
| `PaywallScreen._purchase` | `context.app.setPro(true)` | RevenueCat, StoreKit, Play Billing, WeChat Pay — unlock only after the store confirms |

```dart
// the paywall pops with `true` once the user is on Pro
context.app.setPro(true);
Navigator.of(context).pop(true);
```

```dart
// streaming: append what arrived, keep the same ChatMessage instance,
// flip isStreaming off when the stream closes
final ChatMessage reply = _messages.last;
reply.append(chunk);
setState(() {});
```

Swapping `AppState` for your own state solution is also allowed: keep the public
getters and setters and nothing in the screens changes.

## Verified

- **33 widget tests, one file** (`test/smoke_test.dart`) — `flutter test`: all pass.
  They cover the smoke flow (onboarding → sign in → chat → paywall unlocks Pro),
  streaming and the code card, the language switch at runtime, the auth-tab and
  onboarding-dot transitions, 320 / 360 / 430 dp with no overflow, 320 dp from
  1.3× to 3.0× text scale, switching between email and phone clearing the
  previous field error, wide screens, status-bar legibility in both themes, and
  every keyboard dismissal path (send button, keyboard action, blank space, list
  drag, model sheet).
- `flutter analyze`: **0 issues** (Flutter 3.50.0 / Dart 3.14.0).
- **No third-party packages**: state is `ChangeNotifier` + `InheritedNotifier`,
  and the only pub dependency is `intl`, pinned by the SDK's own
  `flutter_localizations`. No provider, bloc, getx, `google_fonts` or UI kit, so
  `flutter pub get` cannot drift.
- 15 Dart files, ~4,600 lines, in five screens plus models, theme, strings,
  state and four reusable widgets.

## Requirements

- Flutter 3.22+ (verified on 3.50) · Dart 3.4+
- No `android/` or `ios/` folder: run `flutter create .` in the project, then
  keep `lib/` and `pubspec.yaml`
- No API key, no network, no IAP sandbox for the demo

## Licence

Commercial, one licence per developer: unlimited apps you own, client work,
closed-source modifications, no attribution. No resale or redistribution of the
source. Full terms in [`LICENSE-COMMERCIAL.md`](LICENSE-COMMERCIAL.md).

## FAQ

**Do I need Firebase, RevenueCat or an AI provider to see it run?**
No. The demo runs offline: auth shows a toast, the reply is written by a timer,
and the purchase unlocks locally. The three swap points above are all you touch.

**Can I use it in a client project?**
Yes — one licence per developer, and the client receives an application, not the
kit's source.

**Is the annual discount hard-coded?**
No. It is computed from `price` and `originalPrice` by `savingsPercent`, and the
percentage disappears when there is no honest saving to show.

**Why do the screenshots show ¥ prices?**
The demo catalogue is Chinese-first (¥29.9 / ¥199), and the app ships Chinese and
English with a runtime switch. Change `demoPlans` and `AppStrings`, and both the
copy and the money follow.

## Links

- Gumroad: https://stephencolor.gumroad.com/l/flutter-ai-starter-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit
- Store: https://stephencolor.gumroad.com?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit
- Same series:
  - VoiceMode Kit — the full-screen voice assistant: [GitHub](https://github.com/StephenColor/flutter-voice-mode-kit) · [Gumroad](https://stephencolor.gumroad.com/l/flutter-voice-mode-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit)
  - StreamKit — streamed markdown for AI chat: [GitHub](https://github.com/StephenColor/flutter-streaming-markdown-kit) · [Gumroad](https://stephencolor.gumroad.com/l/flutter-streaming-markdown-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit)
  - PaywallFlow Kit — six paywall templates: [GitHub](https://github.com/StephenColor/flutter-paywall-flow-kit) · [Gumroad](https://stephencolor.gumroad.com/l/flutter-paywall-flow-kit?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit)
- Write-up: https://dev.to/stephencolor/building-a-streaming-ai-chat-app-in-flutter-with-zero-state-management-dependencies-33g2

## Verified Tests & Fixed-Bug Log

- **Test suite — 33 tests: 33 passed, 0 skipped, 0 failing.** `flutter analyze`: 0 issues (Flutter 3.50.0 / Dart 3.14.0).
- **Real bugs found after the suite was green: 2** — form state · layout overflow.
- **From the bug log (quoted from the audit record):**

> After an email validation error, switching to the phone tab cleared the field but left “Enter a valid email” on screen. Four more rows overflowed at 2.2× on 320 dp: onboarding title, sign-in method switch, “or continue with”, chat model pill.

Counts match the [2026 archive](https://stephencolor.github.io/ios-flutter-2026-archive/) snapshot: 1,731 tests and 20 real bugs across the ten Flutter kits (December 2026 audit).

## Known Limitations / Out of Scope

- **This repository is the showcase, not the product.** It holds the README, licence and screenshots; the full Flutter project — 15 Dart files, ~4,600 lines, 33 widget tests — ships in the paid ZIP. No `.dart` files live here.
- **Stack and requirements:** Flutter 3.22+ (verified on 3.50) · Dart 3.4+; the only pub dependency is `intl`, pinned by the SDK's own `flutter_localizations` — no provider, bloc, getx, `google_fonts` or UI kit.
- **Three demo stubs are local by design.** Auth shows a "demo only" toast; `ChatScreen._streamReply` writes a reply with `Timer.periodic(22 ms)`; `PaywallScreen._purchase` calls `context.app.setPro(true)`. Firebase Auth, RevenueCat, StoreKit / Play Billing and any AI provider are not included — you replace those three points.
- **No `android/` or `ios/` folders:** run `flutter create .` in the project, then keep `lib/` and `pubspec.yaml`.
- **Demo prices are CNY-first** (¥29.9 / month, ¥199 / year against a ¥358.8 reference) and the screenshots show the Chinese locale; change `demoPlans` and `AppStrings` for your own market.
- **Chat state lives in memory** — the only dependency is `intl`; chat-history persistence, accounts and a server are yours to add.

## Before You Buy (FAQ)

**What is in the ZIP, and can I try it before buying?**
The Gumroad ZIP carries the full Flutter project — 15 Dart files and the 33-widget-test suite — plus `CHANGELOG.md`, the README and the commercial licence. Before buying, [try the clickable demo](https://stephencolor.github.io/flutter-ai-starter-kit/#ai-chat): streaming chat, a code card, a tool call and the paywall in HTML, no install.

**What licence do I get, and can I use it in client work?**
Commercial, one licence per developer: unlimited apps you own, client work, closed-source modifications, no attribution; resale or redistribution of the source is not allowed. Full terms: `LICENSE-COMMERCIAL.md`.

**What about refunds, payment methods and the bundle?**
30-day money-back guarantee — reply to your Gumroad receipt. Gumroad checkout accepts card payments; PayPal is not offered at checkout. Or get all ten Flutter kits for **$14.90** in the [Flutter Production Suite bundle](https://stephencolor.gumroad.com/l/flutter-production-suite?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit) (vs $19.00 bought one at a time).

---

## The Flutter Production Suite

Ten zero-dependency Flutter kits, 1,731 tests between them. This one is part of the series — the
[10-in-1 bundle](https://stephencolor.gumroad.com/l/flutter-production-suite?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit) is all ten for **$14.90**, against $19.00 bought one at a time.

<p align="center">
  <a href="https://stephencolor.gumroad.com/l/flutter-production-suite?utm_source=github&utm_medium=repo&utm_campaign=flutter-ai-starter-kit">
    <img src="showcase/series-cover-1280x720.png" alt="The ten kits of the Flutter Production Suite" width="880">
  </a>
</p>

| # | Kit | What it does |
|---|-----|--------------|
| 01 | **AI Starter Kit** *(this kit)* | streaming AI chat plus the subscription paywall behind it |
| 02 | [VoiceMode Kit](https://github.com/StephenColor/flutter-voice-mode-kit) | full-screen voice assistant: waveform, states and barge-in |
| 03 | [StreamKit](https://github.com/StephenColor/flutter-streaming-markdown-kit) | streamed Markdown chat UI with code blocks and tool-call cards |
| 04 | [PaywallFlow Kit](https://github.com/StephenColor/flutter-paywall-flow-kit) | six paywall and trial-funnel layouts on one purchase machine |
| 05 | [SyncSpool Kit](https://github.com/StephenColor/flutter-syncspool-kit) | offline-first sync queue and the sync-status UI for it |
| 06 | [FirstRun Kit](https://github.com/StephenColor/flutter-firstrun-kit) | first-run onboarding, permission priming and a spotlight tour |
| 07 | [FormCraft Kit](https://github.com/StephenColor/flutter-formcraft-kit) | multi-step forms: async validation, branching and draft resume |
| 08 | [PaletteKit](https://github.com/StephenColor/flutter-palette-kit) | command palette with fuzzy, ranked, faceted search |
| 09 | [SlotForge Kit](https://github.com/StephenColor/flutter-slotforge-kit) | booking slots, agenda and time-zone-safe wall-clock time |
| 10 | [BoardForge Kit](https://github.com/StephenColor/flutter-boardforge-kit) | kanban engine: fractional rank keys, WIP limits, batch undo |

The licence in each repository is the same one: use it in unlimited apps, modify it, ship it closed
source. Bundle buyers get the same ten packages, with a bundle README and a manifest listing every
kit's version and test count.
