import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Gavel,
  MessageSquarePlus,
  Scale,
  Search,
  Shield,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../../components/EmptyState";
import { Layout } from "../../components/Layout";
import {
  useAllDisputesQuery,
  useReviewDisputeAdmin,
} from "../../hooks/useDisputes";
import { DisputeDecision, DisputeStatus } from "../../types";
import type { Dispute } from "../../types";

// ---------- Sample data -------------------------------------------------
function fakeP(s: string) {
  return {
    toText: () => s,
    isAnonymous: () => false,
    toUint8Array: () => new Uint8Array(),
    compareTo: () => "eq" as const,
    toJSON: () => s,
    toString: () => s,
  } as unknown as import("@icp-sdk/core/principal").Principal;
}

function buildSampleDisputes(): Dispute[] {
  const NOW = BigInt(Date.now()) * BigInt(1_000_000);
  const DAY = BigInt(86_400_000_000_000);
  return [
    {
      id: BigInt(1),
      status: DisputeStatus.Open,
      title: "Unfair Yield Distribution Allocation",
      description:
        "Co-donor Ahmad Al-Farouq disputes the current yield distribution formula, claiming it does not reflect his proportional contribution of 60% to the joint waqf corpus. The formula applied appears to distribute yield equally, contrary to the original co-donor agreement.",
      evidence:
        "Original co-donor agreement dated 15 March 2023, ledger entries showing individual contributions, signed deed of endowment with distribution schedule.",
      raisedBy: fakeP("aaaaa-aa"),
      waqfId: BigInt(2),
      createdAt: NOW - DAY * BigInt(2),
      updatedAt: NOW - DAY * BigInt(2),
      mediationNotes: undefined,
      rulingNotes: undefined,
      rulingBy: undefined,
    },
    {
      id: BigInt(2),
      status: DisputeStatus.UnderReview,
      title: "Investment Instrument Objection — Musharakah Venture",
      description:
        "Co-donor Mariam Suleiman objects to the allocation of 25% of the joint corpus to the Musharakah Venture instrument on grounds that it was not unanimously agreed upon. She contends that any allocation above 15% to equity-linked instruments requires full co-donor consensus.",
      evidence:
        "Joint Investment Policy document (Clause 4.3), email correspondence with trustee dated 10 January 2024, previous board meeting minutes.",
      raisedBy: fakeP("bbbbb-bb"),
      waqfId: BigInt(2),
      createdAt: NOW - DAY * BigInt(6),
      updatedAt: NOW - DAY * BigInt(4),
      mediationNotes:
        "Initial review completed. Trustee has been contacted for clarification on the investment approval process. Awaiting their formal response before proposing mediation terms.",
      rulingNotes: undefined,
      rulingBy: undefined,
    },
    {
      id: BigInt(3),
      status: DisputeStatus.Mediation,
      title: "Cause Allocation Change Without Consent",
      description:
        "Co-donor Ibrahim Hassan disputes a unilateral change to the cause allocation that redirected 10% of yield from Al-Noor Education to the newly created Baitul Shifa Healthcare cause. This change was made without consulting all co-donors.",
      evidence:
        "Cause allocation history screenshot, original waqf deed specifying education as primary cause, trustee communication log.",
      raisedBy: fakeP("ccccc-cc"),
      waqfId: BigInt(3),
      createdAt: NOW - DAY * BigInt(14),
      updatedAt: NOW - DAY * BigInt(3),
      mediationNotes:
        "Mediation session held on 5 April 2026. Both parties presented their positions. The trustee acknowledged the procedural gap and proposed restoring the original allocation pending a formal co-donor vote. Co-donor Ibrahim has conditionally accepted; awaiting written confirmation.",
      rulingNotes: undefined,
      rulingBy: undefined,
    },
    {
      id: BigInt(4),
      status: DisputeStatus.Escalated,
      title: "Corpus Withdrawal Request — Policy Violation Alleged",
      description:
        "Co-donor Fatimah Okonkwo alleges that a recent partial corpus withdrawal of NGN 5,000,000 violates the irrevocability clause of the Joint Waqf deed. She is requesting the amount be returned to the corpus and the action be formally reversed.",
      evidence:
        "Waqf deed irrevocability clause (Section 2.1), transaction record showing the withdrawal, correspondence from trustee providing justification.",
      raisedBy: fakeP("dddddd-dd"),
      waqfId: BigInt(3),
      createdAt: NOW - DAY * BigInt(21),
      updatedAt: NOW - DAY * BigInt(7),
      mediationNotes:
        "Admin mediation was attempted but co-donor rejected the proposed resolution. Matter has been formally escalated to the Shariah Board for a binding ruling on the Waqf irrevocability principle.",
      rulingNotes: undefined,
      rulingBy: undefined,
    },
    {
      id: BigInt(5),
      status: DisputeStatus.Resolved,
      title: "Beneficiary Eligibility Criteria Amendment",
      description:
        "Co-donor Yusuf Adeyemi disputed the amendment to beneficiary eligibility criteria that narrowed the qualifying age range from 18–60 to 25–55, thereby excluding some existing beneficiaries.",
      evidence:
        "Original and amended beneficiary eligibility policy, list of affected beneficiaries, trustee communication records.",
      raisedBy: fakeP("eeeee-ee"),
      waqfId: BigInt(2),
      createdAt: NOW - DAY * BigInt(45),
      updatedAt: NOW - DAY * BigInt(10),
      mediationNotes:
        "Trustee agreed to grandfather existing beneficiaries who were enrolled under the previous criteria. New criteria will apply only to future applicants.",
      rulingNotes: undefined,
      rulingBy: undefined,
    },
    {
      id: BigInt(6),
      status: DisputeStatus.Closed,
      title: "Duplicate Contribution Record Dispute",
      description:
        "Co-donor Bilal Umar raised a concern about a duplicate entry in the contribution ledger showing an additional NGN 200,000 contribution that was not made.",
      evidence:
        "Bank statement for the relevant period, waqf contribution ledger extract.",
      raisedBy: fakeP("ffffff-ff"),
      waqfId: BigInt(2),
      createdAt: NOW - DAY * BigInt(60),
      updatedAt: NOW - DAY * BigInt(30),
      mediationNotes:
        "Ledger review confirmed the entry was a data import error. Duplicate record removed. Corpus balance corrected.",
      rulingNotes: undefined,
      rulingBy: undefined,
    },
  ];
}

const WAQF_NAMES: Record<string, string> = {
  "1": "Al-Noor Education Waqf",
  "2": "Baitul Rahma Joint Waqf",
  "3": "Taqwa Community Joint Waqf",
};

const DONOR_NAMES: Record<string, string> = {
  "aaaaa-aa": "Ahmad Al-Farouq",
  "bbbbb-bb": "Mariam Suleiman",
  "ccccc-cc": "Ibrahim Hassan",
  "dddddd-dd": "Fatimah Okonkwo",
  "eeeee-ee": "Yusuf Adeyemi",
  "ffffff-ff": "Bilal Umar",
};

// ---------- Status config -----------------------------------------------
type StatusFilter = "All" | DisputeStatus;

interface StatusConfig {
  label: string;
  badgeClass: string;
  icon: React.ElementType;
  filterLabel: string;
}

const STATUS_CONFIG: Record<DisputeStatus, StatusConfig> = {
  [DisputeStatus.Open]: {
    label: "Open",
    badgeClass: "bg-yellow-50 text-yellow-700 border-yellow-300",
    icon: Clock,
    filterLabel: "Open",
  },
  [DisputeStatus.UnderReview]: {
    label: "Under Review",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    icon: Search,
    filterLabel: "Under Review",
  },
  [DisputeStatus.Mediation]: {
    label: "Mediation",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    icon: MessageSquarePlus,
    filterLabel: "Mediation",
  },
  [DisputeStatus.Escalated]: {
    label: "Escalated",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    icon: AlertTriangle,
    filterLabel: "Escalated",
  },
  [DisputeStatus.Resolved]: {
    label: "Resolved",
    badgeClass: "bg-green-50 text-green-700 border-green-200",
    icon: CheckCircle2,
    filterLabel: "Resolved",
  },
  [DisputeStatus.Closed]: {
    label: "Closed",
    badgeClass: "bg-muted text-muted-foreground border-border",
    icon: XCircle,
    filterLabel: "Closed",
  },
};

// ---------- Stat card ---------------------------------------------------
interface StatCardProps {
  label: string;
  count: number;
  colorClass: string;
  icon: React.ElementType;
}

function StatCard({ label, count, colorClass, icon: Icon }: StatCardProps) {
  return (
    <div
      className={`rounded-xl border p-4 flex items-center gap-3 ${colorClass}`}
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      <div>
        <p className="text-2xl font-bold leading-tight">{count}</p>
        <p className="text-xs font-medium opacity-80">{label}</p>
      </div>
    </div>
  );
}

// ---------- Dispute card -----------------------------------------------
interface DisputeCardProps {
  dispute: Dispute;
  onAction: (
    id: bigint,
    decision: DisputeDecision,
    notes: string,
  ) => Promise<void>;
  isPending: boolean;
}

function DisputeCard({ dispute, onAction, isPending }: DisputeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeAction, setActiveAction] = useState<
    "resolve" | "escalate" | null
  >(null);
  const [noteText, setNoteText] = useState("");

  const cfg = STATUS_CONFIG[dispute.status];
  const Icon = cfg.icon;
  const waqfName =
    WAQF_NAMES[dispute.waqfId.toString()] ??
    `Waqf #${dispute.waqfId.toString()}`;
  const raisedByText = dispute.raisedBy.toText();
  const donorName =
    DONOR_NAMES[raisedByText] ?? `${raisedByText.slice(0, 12)}…`;
  const createdDate = new Date(
    Number(dispute.createdAt / BigInt(1_000_000)),
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  async function handleConfirm() {
    if (!activeAction) return;
    const decision =
      activeAction === "resolve"
        ? DisputeDecision.Resolve
        : DisputeDecision.Escalate;
    await onAction(dispute.id, decision, noteText);
    setActiveAction(null);
    setNoteText("");
  }

  async function handleAcknowledge() {
    await onAction(dispute.id, DisputeDecision.Acknowledge, "");
  }

  const isReadOnly =
    dispute.status === DisputeStatus.Escalated ||
    dispute.status === DisputeStatus.Resolved ||
    dispute.status === DisputeStatus.Closed;

  return (
    <div
      className="rounded-xl border border-border bg-card shadow-sm overflow-hidden"
      data-ocid="dispute-card"
    >
      {/* Card header */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-sm text-foreground line-clamp-2 leading-snug">
              {dispute.title}
            </h3>
          </div>
          <span
            className={`status-badge text-xs flex-shrink-0 border ${cfg.badgeClass}`}
          >
            <Icon className="h-3 w-3 mr-1" />
            {cfg.label}
          </span>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-yellow-300 bg-yellow-50 text-[#f59e0b] font-medium">
            {waqfName}
          </span>
          <span>·</span>
          <span>{donorName}</span>
          <span>·</span>
          <span>{createdDate}</span>
        </div>

        {/* Description preview */}
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {dispute.description}
        </p>

        {/* Expand toggle */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-1 text-xs text-primary font-medium hover:underline transition-smooth"
          data-ocid="dispute-expand-toggle"
          aria-expanded={expanded}
        >
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
          {expanded ? "Collapse" : "View details"}
        </button>
      </div>

      {/* Expanded section */}
      {expanded && (
        <div className="border-t border-border bg-muted/20 p-4 space-y-4">
          <div>
            <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wide">
              Full Description
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {dispute.description}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wide">
              Evidence Submitted
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed arabesque-border">
              {dispute.evidence}
            </p>
          </div>

          {dispute.mediationNotes && (
            <div>
              <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wide">
                Mediation Notes
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed bg-primary/5 border border-primary/20 rounded-lg px-3 py-2">
                {dispute.mediationNotes}
              </p>
            </div>
          )}

          {dispute.rulingNotes && (
            <div>
              <p className="text-xs font-semibold text-foreground mb-1 uppercase tracking-wide">
                Shariah Board Ruling
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed bg-accent/5 border border-accent/20 rounded-lg px-3 py-2">
                {dispute.rulingNotes}
              </p>
            </div>
          )}

          {/* Action buttons */}
          {!isReadOnly && (
            <div className="pt-1 border-t border-border space-y-3">
              {dispute.status === DisputeStatus.Open && (
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full text-xs"
                  onClick={handleAcknowledge}
                  disabled={isPending}
                  data-ocid="dispute-acknowledge-btn"
                >
                  <Shield className="h-3.5 w-3.5 mr-1.5" />
                  Acknowledge — Begin Review
                </Button>
              )}

              {(dispute.status === DisputeStatus.UnderReview ||
                dispute.status === DisputeStatus.Mediation) && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 text-xs bg-primary text-primary-foreground"
                    onClick={() =>
                      setActiveAction(
                        activeAction === "resolve" ? null : "resolve",
                      )
                    }
                    data-ocid="dispute-resolve-btn"
                  >
                    <Gavel className="h-3.5 w-3.5 mr-1.5" />
                    {dispute.status === DisputeStatus.UnderReview
                      ? "Add Notes & Resolve"
                      : "Mark Resolved"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 text-xs border-red-200 text-red-700 hover:bg-red-50"
                    onClick={() =>
                      setActiveAction(
                        activeAction === "escalate" ? null : "escalate",
                      )
                    }
                    data-ocid="dispute-escalate-btn"
                  >
                    <AlertTriangle className="h-3.5 w-3.5 mr-1.5" />
                    Escalate to Shariah Board
                  </Button>
                </div>
              )}

              {/* Inline note input */}
              {activeAction && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <Textarea
                    placeholder={
                      activeAction === "resolve"
                        ? "Add mediation notes and resolution summary…"
                        : "State grounds for escalation to Shariah Board…"
                    }
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    className="text-xs min-h-[80px] resize-none"
                    data-ocid="dispute-note-input"
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className={`flex-1 text-xs ${activeAction === "resolve" ? "bg-primary text-primary-foreground" : "bg-red-600 text-white hover:bg-red-700"}`}
                      onClick={handleConfirm}
                      disabled={isPending || !noteText.trim()}
                      data-ocid="dispute-confirm-btn"
                    >
                      {isPending
                        ? "Submitting…"
                        : activeAction === "resolve"
                          ? "Confirm Resolution"
                          : "Confirm Escalation"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-xs"
                      onClick={() => {
                        setActiveAction(null);
                        setNoteText("");
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Read-only status labels */}
          {dispute.status === DisputeStatus.Escalated && (
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              <Scale className="h-3.5 w-3.5 flex-shrink-0" />
              Awaiting Shariah Board ruling — no further admin action required
            </div>
          )}
          {dispute.status === DisputeStatus.Resolved && (
            <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700">
              <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0" />
              Dispute resolved
            </div>
          )}
          {dispute.status === DisputeStatus.Closed && (
            <div className="flex items-center gap-2 rounded-lg border border-border bg-muted px-3 py-2 text-xs text-muted-foreground">
              <XCircle className="h-3.5 w-3.5 flex-shrink-0" />
              Dispute closed
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------- Filter bar --------------------------------------------------
const FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "All", label: "All" },
  { value: DisputeStatus.Open, label: "Open" },
  { value: DisputeStatus.UnderReview, label: "Under Review" },
  { value: DisputeStatus.Mediation, label: "Mediation" },
  { value: DisputeStatus.Escalated, label: "Escalated" },
  { value: DisputeStatus.Resolved, label: "Resolved" },
  { value: DisputeStatus.Closed, label: "Closed" },
];

// ---------- Main page ---------------------------------------------------
export default function AdminDisputesReviewPage() {
  const { data: liveDisputes, isLoading } = useAllDisputesQuery();
  const reviewDispute = useReviewDisputeAdmin();

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const disputes: Dispute[] = liveDisputes?.length
    ? liveDisputes
    : buildSampleDisputes();

  // Stats
  const counts = {
    open: disputes.filter((d) => d.status === DisputeStatus.Open).length,
    underReview: disputes.filter((d) => d.status === DisputeStatus.UnderReview)
      .length,
    escalated: disputes.filter((d) => d.status === DisputeStatus.Escalated)
      .length,
    resolved: disputes.filter(
      (d) =>
        d.status === DisputeStatus.Resolved ||
        d.status === DisputeStatus.Closed,
    ).length,
  };

  // Filter
  const filtered = disputes.filter((d) => {
    const matchesStatus = statusFilter === "All" || d.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const waqfName = (WAQF_NAMES[d.waqfId.toString()] ?? "").toLowerCase();
    const matchesSearch =
      !q || d.title.toLowerCase().includes(q) || waqfName.includes(q);
    return matchesStatus && matchesSearch;
  });

  async function handleAction(
    id: bigint,
    decision: DisputeDecision,
    notes: string,
  ) {
    try {
      await reviewDispute.mutateAsync({ disputeId: id, decision, notes });
      const label: Record<DisputeDecision, string> = {
        [DisputeDecision.Acknowledge]: "acknowledged",
        [DisputeDecision.Mediate]: "moved to mediation",
        [DisputeDecision.Escalate]: "escalated to Shariah Board",
        [DisputeDecision.Resolve]: "resolved",
        [DisputeDecision.Close]: "closed",
      };
      toast.success(`Dispute ${label[decision]}`, {
        description: "The audit trail has been updated.",
      });
    } catch {
      toast.error("Action failed", { description: "Please try again." });
    }
  }

  return (
    <Layout
      title="Dispute Mediation Queue"
      subtitle="Joint Waqf co-donor dispute management"
    >
      <div className="p-6 space-y-6">
        {/* Page heading */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2.5 geometric-accent-star">
            <Scale className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-foreground">
              Dispute Mediation Queue
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Review, mediate, and resolve co-donor disputes for Joint Waqf
              structures
            </p>
          </div>
          {!isLoading && (
            <Badge
              variant="outline"
              className="ml-auto border-primary/30 text-primary bg-primary/5 text-sm"
              data-ocid="disputes-total-badge"
            >
              {disputes.length} total
            </Badge>
          )}
        </div>

        {/* Stats bar */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-3"
            data-ocid="disputes-stats-bar"
          >
            <StatCard
              label="Open"
              count={counts.open}
              colorClass="bg-yellow-50 border-yellow-200 text-yellow-700"
              icon={Clock}
            />
            <StatCard
              label="Under Review"
              count={counts.underReview}
              colorClass="bg-blue-50 border-blue-200 text-blue-700"
              icon={Search}
            />
            <StatCard
              label="Escalated"
              count={counts.escalated}
              colorClass="bg-red-50 border-red-200 text-red-700"
              icon={AlertTriangle}
            />
            <StatCard
              label="Resolved / Closed"
              count={counts.resolved}
              colorClass="bg-green-50 border-green-200 text-green-700"
              icon={CheckCircle2}
            />
          </div>
        )}

        {/* Filter bar */}
        <div
          className="flex flex-col sm:flex-row gap-3"
          data-ocid="disputes-filter-bar"
        >
          {/* Status tabs */}
          <div className="flex flex-wrap gap-1.5">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setStatusFilter(opt.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border ${
                  statusFilter === opt.value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-muted/40 text-muted-foreground border-border hover:bg-muted"
                }`}
                data-ocid={`filter-${opt.value.toLowerCase()}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative sm:ml-auto sm:w-56">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="Search by title or waqf…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 text-xs h-8"
              data-ocid="disputes-search-input"
            />
          </div>
        </div>

        <div className="geometric-divider" />

        {/* Dispute list */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-44 w-full rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={Scale}
            title="No disputes to review"
            description="No disputes match your current filters. New co-donor disputes from Joint Waqf structures will appear here."
            data-ocid="disputes-empty-state"
          />
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            data-ocid="disputes-list"
          >
            {filtered.map((dispute) => (
              <DisputeCard
                key={dispute.id.toString()}
                dispute={dispute}
                onAction={handleAction}
                isPending={reviewDispute.isPending}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
