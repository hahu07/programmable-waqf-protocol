import { h as useParams, a as useNavigate, r as reactExports, e as WaqfType, j as jsxRuntimeExports, d as Link, b as ue } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { C as Card, a as CardContent } from "./card-qKIuzWMM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BndN302w.js";
import { I as Input } from "./input-BIbW73hK.js";
import { L as Label } from "./label-BC6NFawe.js";
import { S as Separator } from "./separator-Du7EKTTi.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { L as Layout, a as ChevronRight } from "./Layout-Bty2-QRa.js";
import { u as useGetSuccessionRules, a as useListSuccessionEvents, b as useSetSuccessionRules, U as UserCheck } from "./useSuccession-sd_mgnx2.js";
import { u as useMyWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { g as generateSampleWaqfs } from "./sampleData-Dwlfrh5p.js";
import { H as House } from "./house-Q96qfSv8.js";
import { G as GitBranch } from "./git-branch-DnEaKb0x.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { c as createLucideIcon, S as Shield, X } from "./x-BokeXKHc.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import { C as Calendar } from "./calendar-DnrIl2i_.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { A as ArrowLeft } from "./arrow-left-D-igSowD.js";
import { C as CirclePlus } from "./circle-plus-CyEjPzZC.js";
import { U as Users } from "./users-8E-gWJyb.js";
import { L as LoaderCircle } from "./loader-circle-C5j-HC5B.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
const EMPTY_FORM = { name: "", contact: "", relationship: "" };
function formatTs(ts) {
  return new Date(Number(ts / BigInt(1e6))).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function formatTsFull(ts) {
  return new Date(Number(ts / BigInt(1e6))).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
const EVENT_LABELS = {
  HeirDesignated: "Heir Designated",
  HeirDeceasedConfirmed: "Death Confirmed",
  BackupPromotedToPrimary: "Promoted to Primary",
  NewBackupDesignated: "New Backup Designated"
};
const EVENT_COLORS = {
  HeirDesignated: "border-primary/40 text-primary bg-primary/5",
  HeirDeceasedConfirmed: "border-destructive/40 text-destructive bg-destructive/5",
  BackupPromotedToPrimary: "border-accent/40 text-accent bg-accent/5",
  NewBackupDesignated: "border-primary/40 text-primary bg-primary/5"
};
function HeirCard({ label, description, heir, onEdit }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full rounded-t-lg bg-gradient-to-r from-primary/50 via-accent/50 to-primary/20" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground font-display", children: label })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "outline",
            className: "h-7 gap-1.5 text-xs",
            onClick: onEdit,
            "data-ocid": `edit-${label.toLowerCase().replace(" ", "-")}-btn`,
            children: heir ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-3 w-3" }),
              "Edit"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-3 w-3" }),
              "Add"
            ] })
          }
        )
      ] }),
      heir ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-base font-display", children: heir.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: heir.relationship }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: heir.contact })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: heir.status === "Active" ? "border-primary/40 text-primary bg-primary/5 text-xs shrink-0" : "border-destructive/40 text-destructive bg-destructive/5 text-xs shrink-0",
            children: heir.status
          }
        )
      ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg border border-dashed border-border bg-muted/20 py-6 flex flex-col items-center gap-2 text-center",
          "data-ocid": `${label.toLowerCase().replace(" ", "-")}-empty`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-6 w-6 text-muted-foreground/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Not yet designated" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed border-t border-border pt-3", children: description })
    ] })
  ] });
}
function HeirEditModal({
  label,
  initial,
  open,
  onSave,
  onClose,
  isSaving
}) {
  const [form, setForm] = reactExports.useState(
    initial ? {
      name: initial.name,
      contact: initial.contact,
      relationship: initial.relationship
    } : EMPTY_FORM
  );
  const [errors, setErrors] = reactExports.useState({});
  reactExports.useEffect(() => {
    setForm(
      initial ? {
        name: initial.name,
        contact: initial.contact,
        relationship: initial.relationship
      } : EMPTY_FORM
    );
    setErrors({});
  }, [initial]);
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.contact.trim()) e.contact = "Contact is required";
    if (!form.relationship.trim()) e.relationship = "Relationship is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-md",
      "data-ocid": `heir-edit-modal-${label.toLowerCase().replace(" ", "-")}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "text-heading flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-5 w-5 text-primary" }),
          initial ? `Edit ${label}` : `Add ${label}`
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "heir-name", children: [
              "Full Name ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "heir-name",
                placeholder: "e.g. Ibrahim Al-Hassan",
                value: form.name,
                onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                "aria-invalid": !!errors.name,
                "data-ocid": "heir-name-input"
              }
            ),
            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "heir-relationship", children: [
              "Relationship ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "heir-relationship",
                placeholder: "e.g. Eldest Son, Daughter, Nephew",
                value: form.relationship,
                onChange: (e) => setForm((f) => ({ ...f, relationship: e.target.value })),
                "aria-invalid": !!errors.relationship,
                "data-ocid": "heir-relationship-input"
              }
            ),
            errors.relationship && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.relationship })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "heir-contact", children: [
              "Contact ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "heir-contact",
                placeholder: "Email address or phone number",
                value: form.contact,
                onChange: (e) => setForm((f) => ({ ...f, contact: e.target.value })),
                "aria-invalid": !!errors.contact,
                "data-ocid": "heir-contact-input"
              }
            ),
            errors.contact && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.contact })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                className: "flex-1",
                onClick: onClose,
                disabled: isSaving,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4 mr-1.5" }),
                  "Cancel"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "flex-1",
                onClick: () => validate() && onSave(form),
                disabled: isSaving,
                "data-ocid": "save-heir-btn",
                children: isSaving ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 mr-1.5" }),
                  "Save Heir"
                ] })
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function SuccessionPage() {
  const params = useParams({ strict: false });
  const navigate = useNavigate();
  const waqfId = params.waqfId ? BigInt(params.waqfId) : null;
  const { data: waqfsData } = useMyWaqfs();
  const waqfs = (waqfsData == null ? void 0 : waqfsData.length) ? waqfsData : generateSampleWaqfs();
  const waqf = waqfs.find((w) => w.id === waqfId) ?? null;
  const { data: rules, isLoading: rulesLoading } = useGetSuccessionRules(waqfId);
  const { data: events, isLoading: eventsLoading } = useListSuccessionEvents(waqfId);
  const setRules = useSetSuccessionRules();
  const [editingPrimary, setEditingPrimary] = reactExports.useState(false);
  const [editingBackup, setEditingBackup] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (waqf && waqf.waqfType !== WaqfType.Family) {
      void navigate({ to: "/donor/waqfs" });
    }
  }, [waqf, navigate]);
  async function savePrimary(data) {
    if (!waqfId) return;
    const currentRules = rules;
    try {
      await setRules.mutateAsync({
        waqfId,
        primaryHeir: { ...data, status: "Active" },
        backupHeir: (currentRules == null ? void 0 : currentRules.backupHeir) ?? null
      });
      ue.success("Primary heir saved");
      setEditingPrimary(false);
    } catch {
      ue.error("Failed to save", { description: "Please try again." });
    }
  }
  async function saveBackup(data) {
    if (!waqfId) return;
    const currentRules = rules;
    try {
      await setRules.mutateAsync({
        waqfId,
        primaryHeir: (currentRules == null ? void 0 : currentRules.primaryHeir) ?? null,
        backupHeir: { ...data, status: "Active" }
      });
      ue.success("Backup heir saved");
      setEditingBackup(false);
    } catch {
      ue.error("Failed to save", { description: "Please try again." });
    }
  }
  const hasRules = !!((rules == null ? void 0 : rules.primaryHeir) || (rules == null ? void 0 : rules.backupHeir));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Succession Rules",
      subtitle: waqf ? waqf.name : "Family Waqf",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/donor/waqfs",
                className: "hover:text-foreground transition-colors flex items-center gap-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-3 w-3" }),
                  "My Waqfs"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[160px]", children: (waqf == null ? void 0 : waqf.name) ?? "…" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "Succession Rules" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-xl border border-border bg-card overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 opacity-5 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0",
                style: {
                  backgroundImage: `repeating-linear-gradient(
                  45deg,
                  currentColor,
                  currentColor 1px,
                  transparent 1px,
                  transparent 12px
                )`
                }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-gradient-to-r from-primary via-accent to-primary/40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GitBranch, { className: "h-6 w-6 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Family Succession Plan" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Define who inherits the management of this waqf" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: hasRules ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "border-primary/40 text-primary bg-primary/5 gap-1.5",
                  "data-ocid": "succession-status-set",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
                    "Rules Set"
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "border-yellow-300 text-[#f59e0b] bg-yellow-50 gap-1.5",
                  "data-ocid": "succession-status-unset",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3 w-3" }),
                    "Not Configured"
                  ]
                }
              ) })
            ] })
          ] }),
          rulesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 rounded-xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 rounded-xl" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "grid grid-cols-1 md:grid-cols-2 gap-4",
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.3 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  HeirCard,
                  {
                    label: "Primary Heir",
                    description: "First in line to assume management of this waqf upon the founding donor's passing.",
                    heir: (rules == null ? void 0 : rules.primaryHeir) ?? null,
                    onEdit: () => setEditingPrimary(true)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  HeirCard,
                  {
                    label: "Backup Heir",
                    description: "If the primary heir passes away and is confirmed by an administrator, the backup heir automatically becomes the primary heir.",
                    heir: (rules == null ? void 0 : rules.backupHeir) ?? null,
                    onEdit: () => setEditingBackup(true)
                  }
                )
              ]
            }
          ),
          (rules == null ? void 0 : rules.lastUpdated) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3 w-3" }),
            "Last updated: ",
            formatTs(rules.lastUpdated),
            " by",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
              rules.lastUpdatedBy.slice(0, 10),
              "…"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground", children: "Succession Event History" })
            ] }),
            eventsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, i)) }) : !(events == null ? void 0 : events.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "rounded-xl border border-dashed border-border bg-muted/20 py-10 flex flex-col items-center gap-2 text-center",
                "data-ocid": "empty-events-state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-8 w-8 text-muted-foreground/30" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No succession events recorded yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-xs", children: "Events will appear here when heirs are designated or succession transitions occur." })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "succession-events-list", children: events.map((event, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -8 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: i * 0.07 },
                className: "flex gap-3 rounded-lg border border-border bg-card p-3",
                "data-ocid": "succession-event-row",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1 pt-0.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary/60 shrink-0" }),
                    i < events.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px flex-1 bg-border min-h-[16px]" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: `text-xs ${EVENT_COLORS[event.eventType]}`,
                          children: EVENT_LABELS[event.eventType]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Badge,
                        {
                          variant: "outline",
                          className: "text-xs text-muted-foreground",
                          children: [
                            event.heirRole,
                            " Heir"
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: event.heirName }),
                    event.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-relaxed", children: event.notes }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1 flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-2.5 w-2.5" }),
                      formatTsFull(event.timestamp),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-1", children: "·" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
                        event.adminPrincipal.slice(0, 10),
                        "…"
                      ] })
                    ] })
                  ] })
                ]
              },
              event.id.toString()
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/donor/waqfs", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-1.5",
              "data-ocid": "back-to-waqfs-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                "Back to My Waqfs"
              ]
            }
          ) }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          HeirEditModal,
          {
            label: "Primary Heir",
            initial: (rules == null ? void 0 : rules.primaryHeir) ?? null,
            open: editingPrimary,
            onSave: savePrimary,
            onClose: () => setEditingPrimary(false),
            isSaving: setRules.isPending
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          HeirEditModal,
          {
            label: "Backup Heir",
            initial: (rules == null ? void 0 : rules.backupHeir) ?? null,
            open: editingBackup,
            onSave: saveBackup,
            onClose: () => setEditingBackup(false),
            isSaving: setRules.isPending
          }
        )
      ]
    }
  );
}
export {
  SuccessionPage as default
};
