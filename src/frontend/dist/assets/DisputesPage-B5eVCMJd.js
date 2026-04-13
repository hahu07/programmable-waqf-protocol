import { r as reactExports, e as WaqfType, j as jsxRuntimeExports, f as cn, z as DisputeStatus, b as ue } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-qKIuzWMM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BndN302w.js";
import { I as Input } from "./input-BIbW73hK.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DyCn8EmA.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { L as Layout, d as Scale } from "./Layout-Bty2-QRa.js";
import { u as useMyDisputesQuery, a as useCreateDispute } from "./useDisputes-DLxje11A.js";
import { u as useMyWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { C as CircleAlert } from "./circle-alert-BcOVKzrg.js";
import { P as Plus } from "./plus-DqNxdILy.js";
import { a as ChevronUp, C as ChevronDown } from "./chevron-up-DNiBIG-X.js";
import "./x-BokeXKHc.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./index-DfaodXJo.js";
import "./index-CslqWXfd.js";
import "./useMutation-Cu0zlA2H.js";
function getDisputeStatusConfig(status) {
  switch (status) {
    case DisputeStatus.Open:
      return {
        label: "Open",
        className: "bg-yellow-50 text-yellow-700 border border-yellow-300"
      };
    case DisputeStatus.UnderReview:
      return {
        label: "Under Review",
        className: "bg-blue-50 text-blue-700 border border-blue-300"
      };
    case DisputeStatus.Mediation:
      return {
        label: "Mediation",
        className: "bg-orange-50 text-orange-700 border border-orange-300"
      };
    case DisputeStatus.Escalated:
      return {
        label: "Escalated",
        className: "bg-destructive/10 text-destructive border border-destructive/30"
      };
    case DisputeStatus.Resolved:
      return {
        label: "Resolved",
        className: "bg-primary/10 text-primary border border-primary/30"
      };
    case DisputeStatus.Closed:
      return {
        label: "Closed",
        className: "bg-muted/60 text-muted-foreground border border-border"
      };
  }
}
function DisputeCard({ dispute, waqfName }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const statusConfig = getDisputeStatusConfig(dispute.status);
  const createdDate = new Date(
    Number(dispute.createdAt / BigInt(1e6))
  ).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "card-elevated transition-smooth",
      "data-ocid": `dispute-card-${dispute.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-heading text-base font-semibold text-foreground truncate", children: dispute.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-primary", children: waqfName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: createdDate })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: cn(
                    "text-xs font-semibold tracking-wide rounded-full px-3 py-1",
                    statusConfig.className
                  ),
                  children: statusConfig.label
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "aria-label": expanded ? "Collapse" : "Expand",
                  onClick: () => setExpanded((e) => !e),
                  className: "rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth",
                  "data-ocid": `dispute-expand-${dispute.id}`,
                  children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
                }
              )
            ] })
          ] }),
          !expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed", children: dispute.description })
        ] }),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "geometric-divider" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: dispute.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5", children: "Evidence" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed arabesque-border", children: dispute.evidence })
          ] }),
          dispute.mediationNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-orange-50 border border-orange-200 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold text-orange-700 uppercase tracking-wider mb-1", children: "Mediation Notes" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-orange-800 leading-relaxed", children: dispute.mediationNotes })
          ] }),
          dispute.rulingNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-primary/5 border border-primary/20 p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold text-primary uppercase tracking-wider mb-1", children: "Shariah Board Ruling" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: dispute.rulingNotes })
          ] })
        ] })
      ]
    }
  );
}
function RaiseDisputeModal({
  open,
  onClose,
  jointWaqfs
}) {
  const createDispute = useCreateDispute();
  const [waqfId, setWaqfId] = reactExports.useState("");
  const [title, setTitle] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [evidence, setEvidence] = reactExports.useState("");
  function handleClose() {
    setWaqfId("");
    setTitle("");
    setDescription("");
    setEvidence("");
    onClose();
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!waqfId || !title.trim() || !description.trim() || !evidence.trim()) {
      ue.error("Please fill in all required fields.");
      return;
    }
    try {
      await createDispute.mutateAsync({
        waqfId: BigInt(waqfId),
        title: title.trim(),
        description: description.trim(),
        evidence: evidence.trim()
      });
      ue.success(
        "Dispute raised successfully. The admin has been notified."
      );
      handleClose();
    } catch {
      ue.error("Failed to raise dispute. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && handleClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-heading text-lg flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-5 w-5 text-primary" }),
      "Raise a Dispute"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "dispute-waqf", children: [
          "Joint Waqf ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: waqfId, onValueChange: setWaqfId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "dispute-waqf", "data-ocid": "dispute-waqf-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select a Joint Waqf…" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: jointWaqfs.map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: w.id.toString(), children: w.name }, w.id.toString())) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "dispute-title", children: [
          "Dispute Title ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "dispute-title",
            placeholder: "e.g. Yield allocation disagreement",
            value: title,
            onChange: (e) => setTitle(e.target.value),
            maxLength: 120,
            "data-ocid": "dispute-title-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "dispute-description", children: [
          "Description ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "dispute-description",
            placeholder: "Describe the disagreement in detail — what happened and what resolution you seek.",
            value: description,
            onChange: (e) => setDescription(e.target.value),
            rows: 4,
            className: "resize-none",
            "data-ocid": "dispute-description-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "dispute-evidence", children: [
          "Supporting Evidence ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            id: "dispute-evidence",
            placeholder: "Cite relevant documents, dates, agreements, or references that support your position.",
            value: evidence,
            onChange: (e) => setEvidence(e.target.value),
            rows: 3,
            className: "resize-none",
            "data-ocid": "dispute-evidence-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: handleClose,
            disabled: createDispute.isPending,
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: createDispute.isPending,
            "data-ocid": "dispute-submit-btn",
            children: createDispute.isPending ? "Submitting…" : "Submit Dispute"
          }
        )
      ] })
    ] })
  ] }) });
}
function DisputeSkeletons() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-2/3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/3" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full mt-2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-4/5" })
  ] }) }, i)) });
}
function DisputeEmptyState({ onRaise }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-20 px-6 text-center",
      "data-ocid": "disputes-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "80",
              height: "80",
              viewBox: "0 0 80 80",
              className: "opacity-30",
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "polygon",
                  {
                    points: "40,4 47,27 72,27 52,42 59,65 40,50 21,65 28,42 8,27 33,27",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    className: "text-primary"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "polygon",
                  {
                    points: "40,12 45,29 63,29 49,39 54,57 40,47 26,57 31,39 17,29 35,29",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1",
                    className: "text-accent"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "circle",
                  {
                    cx: "40",
                    cy: "40",
                    r: "6",
                    fill: "currentColor",
                    className: "text-primary",
                    fillOpacity: "0.15"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full bg-primary/8 blur-xl" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-heading text-lg font-semibold text-foreground mb-2", children: "No disputes raised" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-sm leading-relaxed mb-6", children: "You have not raised any disputes on your Joint Waqfs. If a disagreement arises with a co-donor, you can raise a formal dispute here." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: onRaise, "data-ocid": "disputes-empty-cta", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-2" }),
          "Raise a Dispute"
        ] })
      ]
    }
  );
}
function DisputesPage() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const { data: disputes, isLoading: disputesLoading } = useMyDisputesQuery();
  const { data: allWaqfs, isLoading: waqfsLoading } = useMyWaqfs();
  const jointWaqfs = (allWaqfs ?? []).filter(
    (w) => w.waqfType === WaqfType.Joint
  );
  const isNotCoFounder = !waqfsLoading && jointWaqfs.length === 0;
  const isLoading = disputesLoading || waqfsLoading;
  const jointWaqfOptions = jointWaqfs.map((w) => ({
    id: w.id,
    name: w.name
  }));
  const waqfNameMap = {};
  for (const w of allWaqfs ?? []) {
    waqfNameMap[w.id.toString()] = w.name;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "My Disputes",
      subtitle: "Joint Waqf co-donor dispute management",
      actions: !isNotCoFounder ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setModalOpen(true),
          "data-ocid": "raise-dispute-btn",
          disabled: jointWaqfs.length === 0,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
            "Raise a Dispute"
          ]
        }
      ) : void 0,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-8 space-y-8 max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "font-display text-3xl font-bold text-foreground",
                style: { fontFamily: "var(--font-display)" },
                children: "My Disputes"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 w-12 bg-[#f59e0b] rounded-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 w-4 bg-primary/30 rounded-full" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "Formally raise and track co-donor disputes on your Joint Waqfs. All disputes are reviewed by the Admin and, if unresolved, escalated to the Shariah Board for a binding ruling." })
          ] }),
          isNotCoFounder && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-3 rounded-lg border border-accent/30 bg-accent/8 p-4",
              "aria-live": "polite",
              "data-ocid": "not-cofounder-banner",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-5 w-5 text-[#f59e0b] flex-shrink-0 mt-0.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "No Joint Waqf memberships found" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5 leading-relaxed", children: "You are not a co-donor of any Joint Waqf. Disputes can only be raised by co-donors. If you believe this is an error, contact the Waqf administrator." })
                ] })
              ]
            }
          ),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(DisputeSkeletons, {}) : !disputes || disputes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DisputeEmptyState, { onRaise: () => setModalOpen(true) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "disputes-list", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                disputes.length,
                " dispute",
                disputes.length !== 1 ? "s" : "",
                " ",
                "found"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  onClick: () => setModalOpen(true),
                  disabled: isNotCoFounder,
                  "data-ocid": "raise-dispute-btn-secondary",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
                    "Raise a Dispute"
                  ]
                }
              )
            ] }),
            disputes.map((dispute) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              DisputeCard,
              {
                dispute,
                waqfName: waqfNameMap[dispute.waqfId.toString()] ?? "Joint Waqf"
              },
              dispute.id.toString()
            ))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          RaiseDisputeModal,
          {
            open: modalOpen,
            onClose: () => setModalOpen(false),
            jointWaqfs: jointWaqfOptions
          }
        )
      ]
    }
  );
}
export {
  DisputesPage as default
};
