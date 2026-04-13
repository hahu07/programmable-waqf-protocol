import { r as reactExports, j as jsxRuntimeExports, W as WaqfStatus, d as Link } from "./index-NLdnOD_h.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { I as Input } from "./input-BIbW73hK.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DyCn8EmA.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { L as Layout, B as BookOpen } from "./Layout-Bty2-QRa.js";
import { W as WaqfCard, a as WaqfDetailModal } from "./WaqfDetailModal-oNiK41s8.js";
import { u as useAllCauses } from "./useCauses-CcHQvGxf.js";
import { u as useMyWaqfs } from "./useWaqfs-mm6f_p4O.js";
import { g as generateSampleWaqfs, a as generateSampleCauses } from "./sampleData-Dwlfrh5p.js";
import { S as Search } from "./search-BdbgBu5N.js";
import { C as CirclePlus } from "./circle-plus-CyEjPzZC.js";
import { m as motion } from "./proxy-BQgOXp39.js";
import "./x-BokeXKHc.js";
import "./index-C18hCNjy.js";
import "./index-DfaodXJo.js";
import "./index-C315ZKXR.js";
import "./index-CslqWXfd.js";
import "./chevron-up-DNiBIG-X.js";
import "./badge-BKUnmdFS.js";
import "./card-qKIuzWMM.js";
import "./StatusBadge-BgRTK3xg.js";
import "./users-8E-gWJyb.js";
import "./house-Q96qfSv8.js";
import "./briefcase-CZ77Rh2B.js";
import "./user-D4RUTJhY.js";
import "./coins-DGrsjbUW.js";
import "./clock-Ce7VK6Hr.js";
import "./calendar-DnrIl2i_.js";
import "./circle-check-Cp1A7dip.js";
import "./git-branch-DnEaKb0x.js";
import "./dialog-BndN302w.js";
import "./index-DyAPvYuF.js";
import "./separator-Du7EKTTi.js";
import "./label-BC6NFawe.js";
import "./table-CYm2ED7u.js";
import "./ContributionTable-XVqMRCBk.js";
import "./textarea-DN6e-g49.js";
import "./loader-circle-C5j-HC5B.js";
import "./upload-B7SZYnjn.js";
import "./arrow-left-D-igSowD.js";
import "./useMutation-Cu0zlA2H.js";
const STATUS_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: WaqfStatus.Draft, label: "Draft" },
  { value: WaqfStatus.PendingApproval, label: "Pending Approval" },
  { value: WaqfStatus.Active, label: "Active" },
  { value: WaqfStatus.Closed, label: "Closed" }
];
function WaqfsPage() {
  const { data: waqfsData, isLoading } = useMyWaqfs();
  const { data: causesData } = useAllCauses();
  const [selectedWaqf, setSelectedWaqf] = reactExports.useState(null);
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const waqfs = waqfsData && waqfsData.length > 0 ? waqfsData : generateSampleWaqfs();
  const causes = causesData && causesData.length > 0 ? causesData : generateSampleCauses();
  const filtered = waqfs.filter((w) => {
    const matchesSearch = !search || w.name.toLowerCase().includes(search.toLowerCase()) || w.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || w.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  function openDetail(waqf) {
    setSelectedWaqf(waqf);
    setModalOpen(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "My Waqfs",
      subtitle: `${waqfs.length} waqf${waqfs.length !== 1 ? "s" : ""} in your portfolio`,
      actions: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/donor/waqfs/create", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", className: "gap-1.5", "data-ocid": "create-waqf-btn", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
        "New Waqf"
      ] }) }),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  placeholder: "Search waqfs…",
                  value: search,
                  onChange: (e) => setSearch(e.target.value),
                  className: "pl-9",
                  "data-ocid": "waqf-search-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: statusFilter, onValueChange: setStatusFilter, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "w-full sm:w-48",
                  "data-ocid": "waqf-status-filter",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: STATUS_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: o.value, children: o.label }, o.value)) })
            ] })
          ] }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-xl" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 py-20 text-center",
              "data-ocid": "empty-waqfs-state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-10 w-10 text-muted-foreground/40 mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: search || statusFilter !== "all" ? "No waqfs match your filters" : "No waqfs yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs", children: search || statusFilter !== "all" ? "Try adjusting your search or filter criteria." : "Create your first waqf to begin your journey of perpetual charity." }),
                !search && statusFilter === "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/donor/waqfs/create", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "mt-4 gap-2", "data-ocid": "empty-create-btn", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
                  "Create your first waqf"
                ] }) })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: filtered.map((waqf, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.07 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(WaqfCard, { waqf, onClick: openDetail })
            },
            waqf.id.toString()
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          WaqfDetailModal,
          {
            waqf: selectedWaqf,
            causes,
            open: modalOpen,
            onOpenChange: setModalOpen
          }
        )
      ]
    }
  );
}
export {
  WaqfsPage as default
};
