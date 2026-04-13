import { j as jsxRuntimeExports, f as cn, i as CauseStatus, W as WaqfStatus } from "./index-NLdnOD_h.js";
function getConfig(status) {
  switch (status) {
    case WaqfStatus.Active:
      return {
        label: "Active",
        className: "bg-primary/10 text-primary border border-primary/30"
      };
    case WaqfStatus.PendingApproval:
      return {
        label: "Pending Approval",
        className: "bg-accent/15 text-accent border border-accent/30"
      };
    case WaqfStatus.Closed:
      return {
        label: "Closed",
        className: "bg-muted/60 text-muted-foreground border border-border"
      };
    case CauseStatus.UnderReview:
      return {
        label: "Under Review",
        className: "bg-accent/15 text-accent border border-accent/30"
      };
    case CauseStatus.Approved:
      return {
        label: "Approved",
        className: "bg-primary/10 text-primary border border-primary/30"
      };
    case CauseStatus.Rejected:
      return {
        label: "Rejected",
        className: "bg-destructive/10 text-destructive border border-destructive/30"
      };
    default:
      return { label: "Draft", className: "bg-muted text-muted-foreground" };
  }
}
function StatusBadge({ status, className }) {
  const config = getConfig(status);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "status-badge text-xs font-semibold tracking-wide",
        config.className,
        className
      ),
      children: config.label
    }
  );
}
export {
  StatusBadge as S
};
