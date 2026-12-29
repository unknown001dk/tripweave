import React, { useEffect, useRef } from "react";
import type { AgentActivityEvent } from "@tripweave/shared-types";

export interface DialogConfig {
  title: string;
  sentence: string;
  confirm: string;
  decline: string;
}

export interface AgentAppMountProps {
  title: string;
  subtitle?: string;
  greeting: string;
  dialogs?: Record<string, DialogConfig>;
  reviewDetails?: (item: { action: string; arguments: Record<string, unknown> }) => {
    refusal?: string;
    details?: [string, string][];
  };
  onActivity?: (event: AgentActivityEvent) => void;
  onEngineReady?: (engine: unknown) => void;
}

function makeEvent(
  phase: AgentActivityEvent["phase"],
  source: string,
  message: string,
  target?: string,
  detail?: string
): AgentActivityEvent {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toLocaleTimeString(),
    source,
    target,
    phase,
    message,
    detail,
  };
}

export function sendPromptToAgent(promptText: string): boolean {
  const input = document.querySelector<HTMLInputElement | HTMLTextAreaElement>(
    '#ns-input, #agent-app .ns-input, #agent-app textarea, #agent-app [data-agent-check="input"]'
  );
  const sendBtn = document.querySelector<HTMLButtonElement>(
    '#ns-send, #agent-app .ns-send, #agent-app button[type="submit"], #agent-app [data-agent-check="send"]'
  );
  if (!input || !sendBtn) return false;
  const proto = input instanceof HTMLTextAreaElement ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
  const nativeSetter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  if (nativeSetter) {
    nativeSetter.call(input, promptText);
  } else {
    input.value = promptText;
  }
  input.dispatchEvent(new Event("input", { bubbles: true }));
  sendBtn.click();
  document.getElementById("assistant")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  return true;
}

export const AgentAppMount: React.FC<AgentAppMountProps> = ({
  title,
  subtitle = "Powered by the Official Cognizant Open Agentic Web Browser Runtime",
  greeting,
  dialogs = {},
  reviewDetails,
  onActivity,
  onEngineReady,
}) => {
  const bootedRef = useRef(false);
  const onActivityRef = useRef(onActivity);
  onActivityRef.current = onActivity;
  const onEngineReadyRef = useRef(onEngineReady);
  onEngineReadyRef.current = onEngineReady;
  const reviewDetailsRef = useRef(reviewDetails);
  reviewDetailsRef.current = reviewDetails;

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;

    let cancelled = false;
    const statusEl = document.querySelector("#assistant-status");
    const siteBase = new URL("./", document.baseURI).href;

    async function startRuntime() {
      try {
        const runtimeUrl = new URL("runtime/index.js", siteBase).href;
        const { boot } = await import(/* @vite-ignore */ runtimeUrl);
        if (cancelled) return;

        const booted = await boot("#agent-app", {
          originUrl: siteBase,
          sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
        });
        if (cancelled) return;

        const { engine, trace } = booted;
        const defaultReview = engine.onActionConfirm;
        const defaultConsent = engine.onConsent;

        // Subscribe to real TraceBus events from the official Open Agentic Web runtime
        if (trace && typeof trace.addEventListener === "function") {
          trace.addEventListener("event", (customEv: Event) => {
            const ev = (customEv as CustomEvent<Record<string, unknown>>).detail;
            if (!ev) return;
            const kind = String(ev.kind || "");
            const phase = String(ev.phase || "");
            const status = String(ev.status || "");

            if (kind === "run" && phase === "start") {
              onActivityRef.current?.(
                makeEvent("analyzing", "Travel Planner", "Run started: analyzing user request", undefined, String(ev.input || "").slice(0, 120))
              );
            } else if (kind === "agent" && phase === "start") {
              onActivityRef.current?.(
                makeEvent("analyzing", String(ev.agent || "Agent"), `Invoking agent (${ev.origin || "local"})`)
              );
            } else if (kind === "remote_fetch" && phase === "end") {
              const target = String(ev.brand || ev.peerOrigin || "Partner");
              if (status === "error") {
                onActivityRef.current?.(
                  makeEvent("error", "Runtime", `Failed fetching partner ${target}`, target, String(ev.error || ""))
                );
              } else {
                onActivityRef.current?.(
                  makeEvent("partner_called", "Runtime", `Loaded ${target} (${ev.network})`, target)
                );
              }
            } else if (kind === "remote_call" && phase === "start") {
              const target = String(ev.peerLabel || ev.peerOrigin || ev.target || "Partner");
              onActivityRef.current?.(
                makeEvent("partner_called", "Travel Planner", `Sending request to ${target}`, target, String(ev.request || ev.input || "").slice(0, 140))
              );
            } else if (kind === "remote_call" && phase === "end") {
              const target = String(ev.peerLabel || ev.peerOrigin || ev.target || "Partner");
              if (status === "error") {
                onActivityRef.current?.(
                  makeEvent("error", target, `Partner call failed`, target, String(ev.error || ""))
                );
              } else {
                onActivityRef.current?.(
                  makeEvent("partner_responded", target, `Partner response received (${Math.round(Number(ev.durationMs || 0))} ms)`, target, String(ev.responsePreview || "").slice(0, 140))
                );
              }
            } else if (kind === "tool" && phase === "start") {
              const toolName = String(ev.tool || ev.name || "tool");
              onActivityRef.current?.(
                makeEvent("tool_called", String(ev.agent || "Agent"), `Calling ${toolName}`)
              );
            } else if (kind === "tool" && phase === "end") {
              const toolName = String(ev.tool || ev.name || "tool");
              if (status === "error") {
                onActivityRef.current?.(
                  makeEvent("tool_failed", String(ev.agent || "Agent"), `Tool ${toolName} failed`, undefined, String(ev.error || ev.resultPreview || ""))
                );
              } else {
                onActivityRef.current?.(
                  makeEvent("tool_completed", String(ev.agent || "Agent"), `Tool ${toolName} succeeded`, undefined, String(ev.resultPreview || "").slice(0, 140))
                );
              }
            } else if (kind === "run" && phase === "end" && status === "error") {
              onActivityRef.current?.(
                makeEvent("error", "Runtime", `Run failed: ${String(ev.error || "Unknown error")}`)
              );
            } else if (kind === "composition_limit" || kind === "composition_skip") {
              onActivityRef.current?.(
                makeEvent("error", "Runtime", `Execution limit/skip: ${String(ev.reason || kind)}`)
              );
            }
          });
        }

        // Wrap onActionConfirm with site-specific confirmation dialog if configured
        engine.onActionConfirm = async (items: Array<{ action: string; origin: string; arguments: Record<string, unknown> }>) => {
          const pageOrigin = new URL(document.URL).origin;
          if (items.length > 1) {
            for (const item of items) {
              if (item.origin === pageOrigin && Object.hasOwn(dialogs, item.action)) {
                throw new Error(
                  `Nothing ran. "${dialogs[item.action].confirm}" needs its own confirmation.`
                );
              }
            }
          }

          const own = items.length === 1 && items[0].origin === pageOrigin;
          if (own && Object.hasOwn(dialogs, items[0].action)) {
            const dlg = dialogs[items[0].action];
            const info = reviewDetailsRef.current ? reviewDetailsRef.current(items[0]) : { details: [] };
            if (info?.refusal) {
              throw new Error(info.refusal);
            }
            onActivityRef.current?.(
              makeEvent("tool_called", "Runtime", `Awaiting confirmation for ${items[0].action}`)
            );
            const confirmed = await openCustomConfirmDialog(dlg, info?.details || [], items[0]);
            onActivityRef.current?.(
              makeEvent(
                confirmed ? "tool_completed" : "consent_declined",
                "Visitor",
                confirmed ? `Confirmed ${items[0].action}` : `Declined ${items[0].action}`
              )
            );
            return confirmed;
          }
          return defaultReview(items);
        };

        // Wrap onConsent with a clean modal popup and emit real-time consent events
        engine.onConsent = async (info: {
          peerLabel?: string;
          peerOrigin?: string;
          requestText?: string;
          est?: { totalTokens?: number; costText?: string | null };
        }) => {
          const label = info.peerLabel || info.peerOrigin || "Partner Agent";
          onActivityRef.current?.(
            makeEvent(
              "consent_requested",
              "Travel Planner",
              `Requesting visitor consent to contact ${label}`,
              label,
              info.requestText?.slice(0, 140)
            )
          );
          const answer = await defaultConsent(info);
          if (answer === "allow" || answer === "always") {
            onActivityRef.current?.(
              makeEvent(
                "consent_granted",
                "Visitor",
                `Approved (${answer}) contacting ${label}`,
                label
              )
            );
          } else {
            onActivityRef.current?.(
              makeEvent(
                "consent_declined",
                "Visitor",
                `Declined contacting ${label}`,
                label
              )
            );
          }
          return answer;
        };

        // Hook engine trace/turn events if available, or observe #ns-agents / #ns-msgs
        const origRunTurn = typeof engine.runTurn === "function" ? engine.runTurn.bind(engine) : null;
        if (origRunTurn) {
          engine.runTurn = async (...args: unknown[]) => {
            onActivityRef.current?.(
              makeEvent("analyzing", "Travel Planner", "Analyzing request & planning agent execution")
            );
            try {
              const res = await origRunTurn(...args);
              if (res?.trace && Array.isArray(res.trace)) {
                for (const entry of res.trace) {
                  if (entry?.type === "tool.called" || entry?.event === "tool.called") {
                    onActivityRef.current?.(
                      makeEvent(
                        "tool_called",
                        entry.agent || "Agent",
                        `Calling ${entry.tool || entry.name || "tool"}`
                      )
                    );
                  } else if (entry?.type === "tool.completed" || entry?.event === "tool.completed") {
                    onActivityRef.current?.(
                      makeEvent(
                        "tool_completed",
                        entry.agent || "Agent",
                        `Completed ${entry.tool || entry.name || "tool"}`
                      )
                    );
                  } else if (entry?.type === "tool.failed" || entry?.event === "tool.failed") {
                    onActivityRef.current?.(
                      makeEvent(
                        "tool_failed",
                        entry.agent || "Agent",
                        `Failed ${entry.tool || entry.name || "tool"}`,
                        undefined,
                        entry.error
                      )
                    );
                  }
                }
              }
              return res;
            } catch (err) {
              onActivityRef.current?.(
                makeEvent(
                  "error",
                  "Runtime",
                  err instanceof Error ? err.message : "Turn execution error"
                )
              );
              throw err;
            }
          };
        }

        const needsKey =
          !engine.mockLLM &&
          !engine.publisherFundedLLM &&
          (!engine.byokKey || engine.byokKey === "demo");

        if (statusEl) {
          statusEl.textContent = needsKey
            ? "Assistant needs your AI provider key. Add it in AI model settings below."
            : "Agent runtime connected and ready.";
        }
        if (!needsKey) {
          const first = document.querySelector("#ns-msgs .ns-msg.bot");
          if (first) first.textContent = greeting;
        }

        onEngineReadyRef.current?.(engine);
      } catch (error) {
        if (statusEl) {
          statusEl.textContent =
            "The assistant runtime could not load. You can still use the page directly.";
        }
        console.error("Assistant startup failed", error);
      }
    }

    startRuntime();
    return () => {
      cancelled = true;
    };
  }, [greeting, dialogs]);

  return (
    <section
      id="assistant"
      aria-labelledby="assistant-heading"
      className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm"
    >
      <div className="mb-3 pb-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="assistant-heading" className="text-base font-semibold text-slate-900">
            {title}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        </div>
        <p id="assistant-status" aria-live="polite" className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-full font-medium">
          Connecting...
        </p>
      </div>

      <div id="agent-app" className="space-y-3">
        <div data-ns-slot="header"></div>
        <div data-ns-slot="chat"></div>
        <div data-ns-slot="agents"></div>
        <div data-ns-slot="settings"></div>
      </div>
    </section>
  );
};

function openCustomConfirmDialog(
  dlg: DialogConfig,
  details: [string, string][],
  item: { action: string; arguments: Record<string, unknown> }
): Promise<boolean> {
  return new Promise((resolve) => {
    const dialog = document.createElement("dialog");
    dialog.className = "assistant-review";

    const h3 = document.createElement("h3");
    h3.textContent = dlg.title;
    h3.tabIndex = -1;
    dialog.appendChild(h3);

    const p = document.createElement("p");
    p.textContent = dlg.sentence;
    dialog.appendChild(p);

    if (details.length > 0) {
      const dl = document.createElement("dl");
      for (const [k, v] of details) {
        const dt = document.createElement("dt");
        dt.textContent = k;
        const dd = document.createElement("dd");
        dd.textContent = v;
        dl.appendChild(dt);
        dl.appendChild(dd);
      }
      dialog.appendChild(dl);
    }

    const tech = document.createElement("details");
    const sum = document.createElement("summary");
    sum.textContent = "Technical details";
    const pre = document.createElement("pre");
    pre.textContent = JSON.stringify({ action: item.action, arguments: item.arguments }, null, 2);
    tech.appendChild(sum);
    tech.appendChild(pre);
    dialog.appendChild(tech);

    const actions = document.createElement("div");
    actions.className = "assistant-review-actions";

    const declineBtn = document.createElement("button");
    declineBtn.type = "button";
    declineBtn.textContent = dlg.decline;
    declineBtn.onclick = () => {
      dialog.close();
      dialog.remove();
      resolve(false);
    };

    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "primary";
    confirmBtn.textContent = dlg.confirm;
    confirmBtn.onclick = () => {
      dialog.close();
      dialog.remove();
      resolve(true);
    };

    actions.appendChild(declineBtn);
    actions.appendChild(confirmBtn);
    dialog.appendChild(actions);

    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      dialog.close();
      dialog.remove();
      resolve(false);
    });

    document.body.appendChild(dialog);
    dialog.showModal();
    h3.focus();
  });
}

function openConsentPopupDialog(info: {
  peerLabel?: string;
  peerOrigin?: string;
  requestText?: string;
  est?: { totalTokens?: number; costText?: string | null };
}): Promise<"allow" | "always" | "decline"> {
  return new Promise((resolve) => {
    const label = info.peerLabel || info.peerOrigin || "Partner Agent";
    const dialog = document.createElement("dialog");
    dialog.className = "assistant-review";

    const h3 = document.createElement("h3");
    h3.textContent = `Contact ${label} on your behalf?`;
    h3.tabIndex = -1;
    dialog.appendChild(h3);

    const meta = document.createElement("p");
    meta.className = "consent-meta";
    const tokens = info.est?.totalTokens ? ` · est. ~${info.est.totalTokens} tokens` : "";
    meta.textContent = `${info.peerOrigin || ""}${tokens}`;
    dialog.appendChild(meta);

    if (info.requestText) {
      const preview = document.createElement("blockquote");
      preview.className = "consent-preview";
      preview.textContent = `“${info.requestText.slice(0, 140)}”`;
      dialog.appendChild(preview);
    }

    const actions = document.createElement("div");
    actions.className = "assistant-review-actions";

    const finish = (val: "allow" | "always" | "decline") => {
      dialog.close();
      dialog.remove();
      resolve(val);
    };

    const declineBtn = document.createElement("button");
    declineBtn.type = "button";
    declineBtn.textContent = "Decline";
    declineBtn.onclick = () => finish("decline");

    const alwaysBtn = document.createElement("button");
    alwaysBtn.type = "button";
    alwaysBtn.textContent = "Always allow";
    alwaysBtn.onclick = () => finish("always");

    const allowBtn = document.createElement("button");
    allowBtn.type = "button";
    allowBtn.className = "primary";
    allowBtn.textContent = "Allow";
    allowBtn.onclick = () => finish("allow");

    actions.appendChild(declineBtn);
    actions.appendChild(alwaysBtn);
    actions.appendChild(allowBtn);
    dialog.appendChild(actions);

    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      finish("decline");
    });

    document.body.appendChild(dialog);
    dialog.showModal();
    h3.focus();
  });
}
