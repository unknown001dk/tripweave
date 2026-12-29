import React from "react";
import { ExternalLink } from "lucide-react";
import { SectionCard, StatusBadge } from "../../../../packages/shared-ui/src/index";
import type { BadgeTone } from "../../../../packages/shared-ui/src/index";
import { PARTNER_DIRECTORY } from "../data/partners";

interface EcosystemPageProps {
  partnerStatus: Record<string, "idle" | "consent" | "responded" | "declined">;
}

const STATUS_META: Record<string, { label: string; tone: BadgeTone }> = {
  idle: { label: "Ready", tone: "slate" },
  consent: { label: "Awaiting Consent", tone: "amber" },
  responded: { label: "Responded", tone: "emerald" },
  declined: { label: "Declined", tone: "rose" },
};

export const EcosystemPage: React.FC<EcosystemPageProps> = ({ partnerStatus }) => (
  <SectionCard
    title="Connected Agent Ecosystem"
    subtitle="Each partner is an independently deployable agentic website exposing its own agent-manifest.json, .network.json, and cross-origin action bridge."
    rightSlot={<StatusBadge label="Closed Peer Policy" tone="emerald" />}
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {PARTNER_DIRECTORY.map((partner) => {
        const Icon = partner.icon;
        const status = partnerStatus[partner.name] || "idle";
        const meta = STATUS_META[status] || STATUS_META.idle;
        return (
          <div key={partner.id} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-sm">
                    <Icon className={`w-5 h-5 ${partner.accent}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{partner.name}</h3>
                    <p className="text-xs text-slate-600">{partner.role}</p>
                  </div>
                </div>
                <StatusBadge label={meta.label} tone={meta.tone} />
              </div>

              <div className="mt-4 space-y-1.5 text-xs">
                <div className="text-slate-500">
                  Origin: <span className="font-mono text-slate-700">{partner.origin}</span>
                </div>
                <div className="text-slate-500 truncate">
                  Network: <span className="font-mono text-slate-700">{partner.networkUrl}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-3">
                {partner.capabilities.map((cap) => (
                  <span key={cap} className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
              <a
                href={`${partner.origin}/agent-manifest.json`}
                target="_blank"
                rel="noreferrer"
                className="text-slate-600 hover:text-slate-900 font-mono hover:underline"
              >
                agent-manifest.json
              </a>
              <a
                href={partner.origin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-cyan-700 hover:underline font-medium"
              >
                Open Independent Site <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  </SectionCard>
);
