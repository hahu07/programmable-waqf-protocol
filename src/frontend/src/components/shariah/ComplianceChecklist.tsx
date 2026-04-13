import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";

export interface ChecklistItem {
  id: string;
  label: string;
  description: string;
}

export const WAQF_CHECKLIST: ChecklistItem[] = [
  {
    id: "riba-free",
    label: "Shariah-compliant instrument verified (Riba-free)",
    description:
      "No interest-bearing instruments, loans, or revenue streams are present in this waqf.",
  },
  {
    id: "asset-backed",
    label: "Asset-backed financing confirmed",
    description:
      "All investments limited to Murabaha, Sukuk, Ijara, Musharakah, and Commodity Murabaha.",
  },
  {
    id: "beneficiary-verified",
    label: "Beneficiary details complete and verified",
    description:
      "Beneficiaries are explicitly named or categorised with unambiguous allocation percentages.",
  },
  {
    id: "allocation-valid",
    label: "Allocation percentages valid and sum to 100%",
    description:
      "Corpus principal is permanently endowed and cause allocation percentages total 100%.",
  },
  {
    id: "no-riba-elements",
    label: "No riba-based elements detected",
    description:
      "Corpus principal is permanently endowed and may never be distributed or consumed.",
  },
  {
    id: "islamic-values",
    label: "Cause aligns with Islamic values and objectives",
    description:
      "The waqf purpose serves a recognised Islamic welfare objective.",
  },
];

export const CAUSE_CHECKLIST: ChecklistItem[] = [
  {
    id: "riba-free",
    label: "Shariah-compliant instrument verified (Riba-free)",
    description:
      "Cause operations, disbursements, and partnerships do not involve riba.",
  },
  {
    id: "asset-backed",
    label: "Asset-backed financing confirmed",
    description:
      "Cause financing structure is asset-backed and free of speculative elements.",
  },
  {
    id: "beneficiary-verified",
    label: "Beneficiary details complete and verified",
    description:
      "Impact metrics and fund usage are clearly defined and auditable.",
  },
  {
    id: "allocation-valid",
    label: "Allocation percentages valid and sum to 100%",
    description:
      "Cause fund allocation percentages are complete and properly documented.",
  },
  {
    id: "no-riba-elements",
    label: "No riba-based elements detected",
    description:
      "Cause does not involve prohibited industries (alcohol, gambling, weapons, etc.).",
  },
  {
    id: "islamic-values",
    label: "Cause aligns with Islamic values and objectives",
    description:
      "Cause demonstrably serves the Muslim community or broader public interest (Maslaha).",
  },
];

interface ComplianceChecklistProps {
  items: ChecklistItem[];
  checked: Set<string>;
  onToggle: (id: string) => void;
  className?: string;
}

export function ComplianceChecklist({
  items,
  checked,
  onToggle,
  className,
}: ComplianceChecklistProps) {
  const checkedCount = items.filter((i) => checked.has(i.id)).length;
  const allChecked = checkedCount === items.length;

  return (
    <div
      className={cn(
        "rounded-lg border-2 border-accent/25 bg-accent/5 p-4 space-y-3",
        className,
      )}
      data-ocid="compliance-checklist"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <h4 className="text-heading text-sm font-semibold text-foreground">
          Shariah Compliance Checklist
        </h4>
        <span
          className={cn(
            "text-xs font-medium px-2 py-0.5 rounded-full",
            allChecked
              ? "bg-primary/10 text-primary"
              : "bg-accent/20 text-accent",
          )}
        >
          {checkedCount}/{items.length} verified
        </span>
      </div>

      <div className="geometric-divider !my-2" />

      {/* Items */}
      <div className="space-y-2">
        {items.map((item) => {
          const isChecked = checked.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggle(item.id)}
              className={cn(
                "w-full text-left rounded-lg border p-3 transition-smooth cursor-pointer",
                isChecked
                  ? "border-accent/40 bg-accent/8"
                  : "border-border bg-muted/20 hover:border-accent/30 hover:bg-muted/30",
              )}
              data-ocid={`checklist-item-${item.id}`}
            >
              <div className="flex items-start gap-3">
                {isChecked ? (
                  <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                )}
                <div className="min-w-0">
                  <p
                    className={cn(
                      "text-xs font-semibold",
                      isChecked ? "text-accent" : "text-foreground",
                    )}
                  >
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
