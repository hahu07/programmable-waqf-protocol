import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Globe,
  Home,
  Infinity as InfinityIcon,
  Info,
  Loader2,
  Lock,
  Plus,
  Tag,
  Target,
  Trash2,
  Upload,
  User,
  Users,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useAllCauses } from "../../hooks/useCauses";
import {
  useAddContribution,
  useCreateWaqf,
  useSubmitWaqf,
  useUpdateContributionPaymentStatus,
} from "../../hooks/useWaqfs";
import { generateSampleCauses } from "../../lib/sampleData";
import {
  type BeneficiaryEntry,
  type BeneficiaryEntryForm,
  type Cause,
  type CauseAllocation,
  Currency,
  InstrumentType,
  PaymentMethod,
  type PaymentMethodForm,
  PaymentStatus,
  type PaymentStatusForm,
  WaqfType,
} from "../../types";

interface CreateWaqfWizardProps {
  onSuccess: () => void;
  onCancel: () => void;
}

interface WizardStep {
  id: number;
  label: string;
  sublabel: string;
}

const STEPS: WizardStep[] = [
  { id: 1, label: "Define Waqf", sublabel: "Details & Cause" },
  { id: 2, label: "Beneficiaries", sublabel: "Allocations" },
  { id: 3, label: "Contribution & Payment", sublabel: "Funding" },
  { id: 4, label: "Review & Submit", sublabel: "Confirm" },
];

const CURRENCIES = Object.values(Currency);

function generateRef(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(Math.random() * 900000) + 100000;
  return `WQF-${year}-${rand}`;
}

function generateTxnId(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(Math.random() * 90000) + 10000;
  return `TXN-${year}-${rand.toString().padStart(5, "0")}`;
}

// ─── Waqf Type Selector ───────────────────────────────────────────────────────
interface WaqfTypeOption {
  type: WaqfType;
  label: string;
  description: string;
  Icon: React.ElementType;
}

const WAQF_TYPE_OPTIONS: WaqfTypeOption[] = [
  {
    type: WaqfType.Personal,
    label: "Personal",
    description:
      "Personal endowment established in your own name or on behalf of an individual",
    Icon: User,
  },
  {
    type: WaqfType.Business,
    label: "Business",
    description: "Establish waqf endowment for your business or company",
    Icon: Briefcase,
  },
  {
    type: WaqfType.Family,
    label: "Family",
    description: "Hereditary endowment with succession notes",
    Icon: Home,
  },
  {
    type: WaqfType.Joint,
    label: "Joint",
    description: "Shared endowment with multiple co-founders",
    Icon: Users,
  },
];

interface WaqfTypeSelectorProps {
  selected: WaqfType;
  onChange: (t: WaqfType) => void;
}

function WaqfTypeSelector({ selected, onChange }: WaqfTypeSelectorProps) {
  return (
    <div>
      <Label className="text-sm font-medium">
        Waqf Type <span className="text-destructive">*</span>
      </Label>
      <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {WAQF_TYPE_OPTIONS.map(({ type, label, description, Icon }) => {
          const isSelected = selected === type;
          return (
            <button
              key={type}
              type="button"
              onClick={() => onChange(type)}
              data-ocid={`waqf-type-${type.toLowerCase()}`}
              className={cn(
                "relative rounded-xl border-2 p-4 text-left transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                isSelected
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/40",
              )}
            >
              {isSelected && (
                <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                  <Check className="h-3 w-3 text-accent-foreground font-bold" />
                </span>
              )}
              <Icon
                className={cn(
                  "h-6 w-6 mb-2",
                  isSelected ? "text-primary" : "text-muted-foreground",
                )}
              />
              <p
                className={cn(
                  "text-sm font-semibold",
                  isSelected ? "text-primary" : "text-foreground",
                )}
              >
                {label}
              </p>
              <p className="text-xs text-muted-foreground leading-snug mt-0.5">
                {description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Co-Founders List ─────────────────────────────────────────────────────────
interface CoFounder {
  _rowId: string;
  name: string;
  role: string;
}

let _coFounderCounter = 0;
function newCoFounder(): CoFounder {
  _coFounderCounter += 1;
  return { _rowId: `cf-${_coFounderCounter}`, name: "", role: "" };
}

interface CoFounderListProps {
  coFounders: CoFounder[];
  onChange: (list: CoFounder[]) => void;
}

function CoFounderList({ coFounders, onChange }: CoFounderListProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Co-Founders</Label>
      <p className="text-xs text-muted-foreground -mt-1">
        Add co-founders who will share stewardship of this waqf.
      </p>
      {coFounders.map((cf, idx) => (
        <div
          key={cf._rowId}
          className="grid grid-cols-[1fr_1fr_32px] gap-2 items-end"
        >
          <div>
            {idx === 0 && (
              <Label className="text-xs text-muted-foreground mb-1 block">
                Name
              </Label>
            )}
            <Input
              placeholder="Full name"
              value={cf.name}
              onChange={(e) =>
                onChange(
                  coFounders.map((c) =>
                    c._rowId === cf._rowId ? { ...c, name: e.target.value } : c,
                  ),
                )
              }
              data-ocid="cofounder-name-input"
            />
          </div>
          <div>
            {idx === 0 && (
              <Label className="text-xs text-muted-foreground mb-1 block">
                Role
              </Label>
            )}
            <Input
              placeholder="e.g. Trustee, Waqif"
              value={cf.role}
              onChange={(e) =>
                onChange(
                  coFounders.map((c) =>
                    c._rowId === cf._rowId ? { ...c, role: e.target.value } : c,
                  ),
                )
              }
              data-ocid="cofounder-role-input"
            />
          </div>
          <button
            type="button"
            onClick={() =>
              onChange(coFounders.filter((c) => c._rowId !== cf._rowId))
            }
            className="h-10 flex items-center justify-center text-destructive/60 hover:text-destructive transition-smooth rounded"
            aria-label="Remove co-founder"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => onChange([...coFounders, newCoFounder()])}
        className="gap-1.5"
        data-ocid="add-cofounder-btn"
      >
        <Plus className="h-3.5 w-3.5" />
        Add Co-Founder
      </Button>
    </div>
  );
}

// ─── Cause Info Modal ─────────────────────────────────────────────────────────
const CAUSE_CATEGORY_LABELS: Record<string, string> = {
  Education: "Education",
  Healthcare: "Healthcare",
  SMEFinancing: "SME Financing",
  Other: "Other",
};

interface CauseInfoModalProps {
  cause: Cause | null;
  open: boolean;
  onClose: () => void;
}

function CauseInfoModal({ cause, open, onClose }: CauseInfoModalProps) {
  if (!cause) return null;
  const categoryKey =
    typeof cause.category === "object"
      ? Object.keys(cause.category as Record<string, unknown>)[0]
      : String(cause.category);
  const categoryLabel = CAUSE_CATEGORY_LABELS[categoryKey] ?? categoryKey;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md w-full" data-ocid="cause-info-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display text-base">
            <BookOpen className="h-4 w-4 text-primary flex-shrink-0" />
            <span className="truncate">{cause.name}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-1">
          {/* Category badge */}
          <div className="flex items-center gap-2 flex-wrap">
            <Badge
              variant="outline"
              className="text-xs border-primary/40 text-primary bg-primary/5"
            >
              {categoryLabel}
            </Badge>
            {cause.status === "Approved" && (
              <Badge
                variant="outline"
                className="text-xs border-primary/30 text-primary bg-primary/5"
              >
                <Check className="h-2.5 w-2.5 mr-1" />
                Shariah Approved
              </Badge>
            )}
          </div>

          {/* Description */}
          <div className="rounded-lg border border-primary/15 bg-primary/5 px-4 py-3">
            <p className="text-sm text-foreground leading-relaxed">
              {cause.description}
            </p>
          </div>

          {/* Key details */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            {cause.fundingTarget && (
              <div className="rounded-lg bg-muted/50 px-3 py-2.5">
                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                  <Target className="h-3 w-3 text-accent" />
                  Funding Target
                </p>
                <p className="font-semibold text-foreground font-mono">
                  {Number(cause.fundingTarget).toLocaleString()}
                </p>
              </div>
            )}
            <div className="rounded-lg bg-muted/50 px-3 py-2.5">
              <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                <CheckCircle className="h-3 w-3 text-primary" />
                Impact Metric
              </p>
              <p className="font-medium text-foreground text-xs leading-snug">
                {cause.impactMetricsLabel}
              </p>
            </div>
            <div className="rounded-lg bg-muted/50 px-3 py-2.5">
              <p className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                <Calendar className="h-3 w-3 text-muted-foreground" />
                Created
              </p>
              <p className="font-medium text-foreground text-xs">
                {new Date(
                  Number(cause.createdAt) / 1_000_000,
                ).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <Separator />

          <Button
            variant="outline"
            className="w-full"
            onClick={onClose}
            data-ocid="cause-info-close-btn"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Step 1: Waqf Details ─────────────────────────────────────────────────────
interface Step1Data {
  waqfType: WaqfType;
  name: string;
  description: string;
  corpusAmount: string;
  currency: string;
  causeAllocations: CauseAllocation[];
  successionNotes: string;
  coFounders: CoFounder[];
}

interface Step1Errors {
  name?: string;
  description?: string;
  corpusAmount?: string;
  causeAllocations?: string;
}

interface Step1Props {
  data: Step1Data;
  onChange: (d: Step1Data) => void;
  causes: Cause[];
  errors: Step1Errors;
}

function StepDetails({ data, onChange, causes, errors }: Step1Props) {
  const [infoCause, setInfoCause] = useState<Cause | null>(null);

  function setField<K extends keyof Step1Data>(key: K, value: Step1Data[K]) {
    onChange({ ...data, [key]: value });
  }

  function addCauseAllocation(causeId: bigint) {
    if (data.causeAllocations.find((ca) => ca.causeId === causeId)) return;
    onChange({
      ...data,
      causeAllocations: [
        ...data.causeAllocations,
        { causeId, percentage: BigInt(0) },
      ],
    });
  }

  function updateAllocationPct(causeId: bigint, pct: string) {
    onChange({
      ...data,
      causeAllocations: data.causeAllocations.map((ca) =>
        ca.causeId === causeId
          ? {
              ...ca,
              percentage: BigInt(
                Math.max(0, Math.min(100, Number.parseInt(pct) || 0)),
              ),
            }
          : ca,
      ),
    });
  }

  function removeCause(causeId: bigint) {
    onChange({
      ...data,
      causeAllocations: data.causeAllocations.filter(
        (ca) => ca.causeId !== causeId,
      ),
    });
  }

  const totalPct = data.causeAllocations.reduce(
    (sum, ca) => sum + Number(ca.percentage),
    0,
  );
  const approvedCauses = causes.filter((c) => c.status === "Approved");
  const availableCauses = approvedCauses.filter(
    (c) => !data.causeAllocations.find((ca) => ca.causeId === c.id),
  );

  return (
    <div className="space-y-5">
      <WaqfTypeSelector
        selected={data.waqfType}
        onChange={(t) => setField("waqfType", t)}
      />

      <Separator />

      {/* Perpetual badge */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 w-fit rounded-full border border-primary/40 bg-primary/8 px-4 py-1.5">
          <Lock className="h-3.5 w-3.5 text-primary" />
          <InfinityIcon className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-primary font-display">
            Perpetual Endowment
          </span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed max-w-prose">
          Waqf is permanent and irrevocable once created. It cannot be revoked
          or dissolved after submission.
        </p>
      </div>

      <div>
        <Label htmlFor="waqf-name" className="text-sm font-medium">
          Waqf Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id="waqf-name"
          placeholder="e.g. Al-Noor Education Waqf"
          value={data.name}
          onChange={(e) => setField("name", e.target.value)}
          className="mt-1"
          data-ocid="waqf-name-input"
        />
        {errors.name && (
          <p className="text-xs text-destructive mt-1">{errors.name}</p>
        )}
      </div>

      <div>
        <Label htmlFor="waqf-desc" className="text-sm font-medium">
          Description <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="waqf-desc"
          placeholder="Describe the purpose and impact of this waqf…"
          value={data.description}
          onChange={(e) => setField("description", e.target.value)}
          className="mt-1 min-h-[80px]"
          data-ocid="waqf-desc-input"
        />
        {errors.description && (
          <p className="text-xs text-destructive mt-1">{errors.description}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="corpus-amount" className="text-sm font-medium">
            Corpus Amount <span className="text-destructive">*</span>
          </Label>
          <Input
            id="corpus-amount"
            type="number"
            min="1"
            placeholder="500000"
            value={data.corpusAmount}
            onChange={(e) => setField("corpusAmount", e.target.value)}
            className="mt-1 font-mono"
            data-ocid="corpus-amount-input"
          />
          {errors.corpusAmount && (
            <p className="text-xs text-destructive mt-1">
              {errors.corpusAmount}
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="waqf-currency" className="text-sm font-medium">
            Currency
          </Label>
          <Select
            value={data.currency}
            onValueChange={(v) => setField("currency", v)}
          >
            <SelectTrigger
              id="waqf-currency"
              className="mt-1"
              data-ocid="currency-select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CURRENCIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Cause Allocations */}
      <div>
        <Label className="text-sm font-medium">Cause Allocations</Label>
        <p className="text-xs text-muted-foreground mt-0.5 mb-2">
          Select Shariah-approved causes and assign percentage allocations (must
          total 100%).
        </p>
        {data.causeAllocations.length > 0 && (
          <div className="space-y-2 mb-2">
            {data.causeAllocations.map((ca) => {
              const cause = causes.find((c) => c.id === ca.causeId);
              return (
                <div
                  key={ca.causeId.toString()}
                  className="flex items-center gap-2 rounded-md bg-muted/40 px-3 py-2"
                >
                  <span className="flex-1 text-sm truncate min-w-0">
                    {cause?.name ?? ca.causeId.toString()}
                  </span>
                  {cause && (
                    <button
                      type="button"
                      onClick={() => setInfoCause(cause)}
                      className="shrink-0 flex items-center justify-center h-7 w-7 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                      aria-label={`View details for ${cause.name}`}
                      data-ocid="cause-info-btn"
                    >
                      <Info className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={ca.percentage.toString()}
                    onChange={(e) =>
                      updateAllocationPct(ca.causeId, e.target.value)
                    }
                    className="w-20 text-center font-mono shrink-0"
                    data-ocid="cause-pct-input"
                  />
                  <span className="text-xs text-muted-foreground">%</span>
                  <button
                    type="button"
                    onClick={() => removeCause(ca.causeId)}
                    className="text-destructive/70 hover:text-destructive transition-smooth p-1 rounded"
                    aria-label="Remove cause"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
            <div
              className={`text-xs font-mono font-semibold ${totalPct === 100 ? "text-primary" : "text-destructive"}`}
            >
              Total: {totalPct}% {totalPct !== 100 && "(must equal 100%)"}
            </div>
          </div>
        )}
        {availableCauses.length > 0 && (
          <Select onValueChange={(v) => addCauseAllocation(BigInt(v))}>
            <SelectTrigger
              className="border-dashed"
              data-ocid="add-cause-select"
            >
              <div className="flex items-center gap-2 text-muted-foreground">
                <Plus className="h-3.5 w-3.5" />
                <span>Add cause…</span>
              </div>
            </SelectTrigger>
            <SelectContent>
              {availableCauses.map((c) => (
                <SelectItem key={c.id.toString()} value={c.id.toString()}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        {errors.causeAllocations && (
          <p className="text-xs text-destructive mt-1">
            {errors.causeAllocations}
          </p>
        )}
      </div>

      {/* Family: Succession Notes */}
      {data.waqfType === WaqfType.Family && (
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2">
          <Label
            htmlFor="succession-notes"
            className="text-sm font-semibold text-primary"
          >
            Succession Notes
          </Label>
          <p className="text-xs text-muted-foreground">
            Describe how this waqf should pass through your family lineage.
          </p>
          <Textarea
            id="succession-notes"
            placeholder="Describe succession order, e.g. First to children, then to grandchildren…"
            value={data.successionNotes}
            onChange={(e) => setField("successionNotes", e.target.value)}
            className="min-h-[100px] bg-background"
            data-ocid="succession-notes-input"
          />
        </div>
      )}

      {/* Joint: Co-Founders */}
      {data.waqfType === WaqfType.Joint && (
        <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
          <CoFounderList
            coFounders={data.coFounders}
            onChange={(list) => setField("coFounders", list)}
          />
        </div>
      )}

      {/* Cause detail info modal */}
      <CauseInfoModal
        cause={infoCause}
        open={infoCause !== null}
        onClose={() => setInfoCause(null)}
      />
    </div>
  );
}

// ─── Step 2: Beneficiaries ────────────────────────────────────────────────────
const CATEGORY_PRESETS = [
  "Poor People",
  "Orphans",
  "Students in Need",
  "Widows",
  "Disabled Individuals",
  "Refugees",
  "Mosques",
  "Dawah",
  "Madrasha",
  "SME Financing",
];

let _rowCounter = 0;
function newNamedRow(): BeneficiaryEntryForm {
  _rowCounter += 1;
  return {
    type: "named",
    _rowId: `row-${_rowCounter}`,
    name: "",
    relationship: "",
    allocationPct: 0,
  };
}
function newCategoryRow(): BeneficiaryEntryForm {
  _rowCounter += 1;
  return {
    type: "category",
    _rowId: `row-${_rowCounter}`,
    categoryName: "",
    allocationPercent: 0,
  };
}

interface Step2Props {
  entries: BeneficiaryEntryForm[];
  onChange: (entries: BeneficiaryEntryForm[]) => void;
  error?: string;
}

function StepBeneficiaries({ entries, onChange, error }: Step2Props) {
  const [addMode, setAddMode] = useState<"named" | "category">("named");

  function addRow() {
    onChange([
      ...entries,
      addMode === "named" ? newNamedRow() : newCategoryRow(),
    ]);
  }

  function removeRow(rowId: string) {
    onChange(entries.filter((e) => e._rowId !== rowId));
  }

  function updateNamed(
    rowId: string,
    field: "name" | "relationship" | "allocationPct",
    val: string,
  ) {
    onChange(
      entries.map((e) => {
        if (e._rowId !== rowId || e.type !== "named") return e;
        if (field === "allocationPct") {
          return {
            ...e,
            allocationPct: Math.max(
              0,
              Math.min(100, Number.parseInt(val) || 0),
            ),
          };
        }
        return { ...e, [field]: val };
      }),
    );
  }

  function updateCategory(
    rowId: string,
    field: "categoryName" | "allocationPercent",
    val: string,
  ) {
    onChange(
      entries.map((e) => {
        if (e._rowId !== rowId || e.type !== "category") return e;
        if (field === "allocationPercent") {
          return {
            ...e,
            allocationPercent: Math.max(
              0,
              Math.min(100, Number.parseInt(val) || 0),
            ),
          };
        }
        return { ...e, categoryName: val };
      }),
    );
  }

  const totalPct = entries.reduce((sum, e) => {
    if (e.type === "named") return sum + e.allocationPct;
    return sum + e.allocationPercent;
  }, 0);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Add named individuals or general beneficiary categories. Total
        allocations must equal 100%.
      </p>

      {/* Entry list */}
      {entries.length > 0 && (
        <div className="space-y-2">
          {entries.map((entry) => (
            <div
              key={entry._rowId}
              className="rounded-lg border border-border bg-muted/20 p-3"
            >
              {entry.type === "named" ? (
                <div className="grid grid-cols-[1fr_1fr_64px_32px] gap-2 items-center">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Name</p>
                    <Input
                      placeholder="Full name"
                      value={entry.name}
                      onChange={(e) =>
                        updateNamed(entry._rowId, "name", e.target.value)
                      }
                      data-ocid="beneficiary-name-input"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">
                      Relationship
                    </p>
                    <Input
                      placeholder="e.g. Son, Spouse"
                      value={entry.relationship}
                      onChange={(e) =>
                        updateNamed(
                          entry._rowId,
                          "relationship",
                          e.target.value,
                        )
                      }
                      data-ocid="beneficiary-rel-input"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">%</p>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={entry.allocationPct.toString()}
                      onChange={(e) =>
                        updateNamed(
                          entry._rowId,
                          "allocationPct",
                          e.target.value,
                        )
                      }
                      className="font-mono text-center"
                      data-ocid="beneficiary-pct-input"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-1 pt-5">
                    <Badge
                      variant="secondary"
                      className="text-[9px] px-1.5 py-0"
                    >
                      <User className="h-2.5 w-2.5 mr-0.5" />
                      Individual
                    </Badge>
                    <button
                      type="button"
                      onClick={() => removeRow(entry._rowId)}
                      className="text-destructive/60 hover:text-destructive transition-smooth rounded p-0.5"
                      aria-label="Remove beneficiary"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-[1fr_64px_32px] gap-2 items-center">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">
                      Category
                    </p>
                    <Select
                      value={entry.categoryName}
                      onValueChange={(v) =>
                        updateCategory(entry._rowId, "categoryName", v)
                      }
                    >
                      <SelectTrigger data-ocid="beneficiary-category-select">
                        <SelectValue placeholder="Select or type…" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORY_PRESETS.map((p) => (
                          <SelectItem key={p} value={p}>
                            {p}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {!CATEGORY_PRESETS.includes(entry.categoryName) && (
                      <Input
                        className="mt-1 text-xs"
                        placeholder="Custom category name"
                        value={entry.categoryName}
                        onChange={(e) =>
                          updateCategory(
                            entry._rowId,
                            "categoryName",
                            e.target.value,
                          )
                        }
                        data-ocid="beneficiary-category-input"
                      />
                    )}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">%</p>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={entry.allocationPercent.toString()}
                      onChange={(e) =>
                        updateCategory(
                          entry._rowId,
                          "allocationPercent",
                          e.target.value,
                        )
                      }
                      className="font-mono text-center"
                      data-ocid="beneficiary-cat-pct-input"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-1 pt-5">
                    <Badge
                      variant="outline"
                      className="text-[9px] px-1.5 py-0 border-accent text-accent"
                    >
                      <Tag className="h-2.5 w-2.5 mr-0.5" />
                      Category
                    </Badge>
                    <button
                      type="button"
                      onClick={() => removeRow(entry._rowId)}
                      className="text-destructive/60 hover:text-destructive transition-smooth rounded p-0.5"
                      aria-label="Remove category"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add controls */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex rounded-lg border border-border overflow-hidden text-xs">
          <button
            type="button"
            onClick={() => setAddMode("named")}
            className={cn(
              "px-3 py-1.5 flex items-center gap-1.5 transition-smooth",
              addMode === "named"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground",
            )}
            data-ocid="add-named-tab"
          >
            <User className="h-3 w-3" />
            Named Individual
          </button>
          <button
            type="button"
            onClick={() => setAddMode("category")}
            className={cn(
              "px-3 py-1.5 flex items-center gap-1.5 transition-smooth",
              addMode === "category"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground",
            )}
            data-ocid="add-category-tab"
          >
            <Tag className="h-3 w-3" />
            General Category
          </button>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addRow}
          className="gap-1.5"
          data-ocid="add-beneficiary-btn"
        >
          <Plus className="h-3.5 w-3.5" />
          Add {addMode === "named" ? "Named Beneficiary" : "Category"}
        </Button>
        {entries.length > 0 && (
          <span
            className={`ml-auto text-xs font-mono font-semibold ${totalPct === 100 ? "text-primary" : "text-destructive"}`}
          >
            Total: {totalPct}%
          </span>
        )}
      </div>

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

// ─── Step 3: Contribution & Payment ───────────────────────────────────────────
interface Step3Data {
  initAmount: string;
  initCurrency: string;
  paymentMethod: PaymentMethodForm;
  paymentStatus: PaymentStatusForm;
  proofOfPaymentUrl: string;
  contributionId: bigint | null;
  // Card fields
  cardholderName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  // Bank transfer subtype
  bankSubtype: "local" | "international";
}

interface CardFieldErrors {
  cardholderName?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
}

const WAQF_REF = generateRef();

interface Step3Props {
  data: Step3Data;
  onChange: (d: Step3Data) => void;
  waqfCurrency: string;
  error?: string;
}

function StepContribution({ data, onChange, error }: Step3Props) {
  const [cardProcessing, setCardProcessing] = useState(false);
  const [fileUploading, setFileUploading] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [cardErrors, setCardErrors] = useState<CardFieldErrors>({});

  function set<K extends keyof Step3Data>(key: K, val: Step3Data[K]) {
    onChange({ ...data, [key]: val });
  }

  function validateCardFields(): boolean {
    const errs: CardFieldErrors = {};
    const digits = data.cardNumber.replace(/\s/g, "");
    if (!data.cardholderName || data.cardholderName.trim().length < 2) {
      errs.cardholderName = "Please enter the cardholder name";
    }
    if (digits.length !== 16) {
      errs.cardNumber = "Please enter a valid 16-digit card number";
    }
    // Validate MM/YY format
    const expiryMatch = data.cardExpiry.match(/^(\d{2})\/(\d{2})$/);
    if (!expiryMatch) {
      errs.cardExpiry = "Please enter a valid expiry date (MM/YY)";
    } else {
      const month = Number.parseInt(expiryMatch[1], 10);
      const year = Number.parseInt(expiryMatch[2], 10) + 2000;
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;
      if (month < 1 || month > 12) {
        errs.cardExpiry = "Please enter a valid expiry date (MM/YY)";
      } else if (
        year < currentYear ||
        (year === currentYear && month < currentMonth)
      ) {
        errs.cardExpiry = "Please enter a valid expiry date (MM/YY)";
      }
    }
    if (data.cardCvv.replace(/\D/g, "").length !== 3) {
      errs.cardCvv = "Please enter a valid CVV (3 digits)";
    }
    setCardErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleExpiryChange(val: string) {
    // Strip all non-digits and slash, then auto-insert slash after MM
    const stripped = val.replace(/[^0-9]/g, "").slice(0, 4);
    let formatted = stripped;
    if (stripped.length >= 3) {
      formatted = `${stripped.slice(0, 2)}/${stripped.slice(2)}`;
    } else if (stripped.length === 2 && data.cardExpiry.length === 1) {
      formatted = `${stripped}/`;
    }
    set("cardExpiry", formatted);
  }

  async function handleCardPay() {
    if (!validateCardFields()) return;
    setCardProcessing(true);
    // Simulate Stripe card processing
    await new Promise((r) => setTimeout(r, 2000));
    setCardProcessing(false);
    onChange({ ...data, paymentStatus: "Completed" });
    toast.success("Payment confirmed!", {
      description: "Your card payment was processed successfully.",
    });
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileUploading(true);
    setFileName(file.name);
    // Simulate object-storage upload
    setTimeout(() => {
      setFileUploading(false);
      const fakeUrl = `https://storage.waqf-protocol.ic/uploads/${Date.now()}-${encodeURIComponent(file.name)}`;
      onChange({
        ...data,
        proofOfPaymentUrl: fakeUrl,
        paymentStatus: "Completed",
      });
      toast.success("Proof of payment uploaded successfully.");
    }, 1500);
  }

  function formatCardNumber(val: string) {
    return val
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  }

  // clear per-field error on change
  function clearCardError(field: keyof CardFieldErrors) {
    setCardErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  const isPaymentDone = data.paymentStatus === "Completed";

  return (
    <div className="space-y-5">
      <p className="text-xs text-muted-foreground">
        Complete your initial contribution to seed the waqf corpus. Payment must
        be confirmed before proceeding.
      </p>

      {/* Amount + Currency */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="init-amount" className="text-sm font-medium">
            Initial Amount <span className="text-destructive">*</span>
          </Label>
          <Input
            id="init-amount"
            type="number"
            min="1"
            placeholder="1000000"
            value={data.initAmount}
            onChange={(e) => set("initAmount", e.target.value)}
            className="mt-1 font-mono"
            data-ocid="init-amount-input"
            disabled={isPaymentDone}
          />
        </div>
        <div>
          <Label htmlFor="init-currency" className="text-sm font-medium">
            Currency
          </Label>
          <Select
            value={data.initCurrency}
            onValueChange={(v) => set("initCurrency", v)}
            disabled={isPaymentDone}
          >
            <SelectTrigger
              id="init-currency"
              className="mt-1"
              data-ocid="init-currency-select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CURRENCIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Payment method selector */}
      {!isPaymentDone && (
        <div>
          <Label className="text-sm font-medium">
            Payment Method <span className="text-destructive">*</span>
          </Label>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {(["Card", "BankTransferLocal"] as PaymentMethodForm[]).map(
              (method) => {
                const isBankSelected =
                  method === "BankTransferLocal" &&
                  (data.paymentMethod === "BankTransferLocal" ||
                    data.paymentMethod === "BankTransferInternational");
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => set("paymentMethod", method)}
                    data-ocid={`payment-method-${method.toLowerCase()}`}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                      data.paymentMethod === method || isBankSelected
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-primary/40",
                    )}
                  >
                    {method === "Card" ? (
                      <CreditCard
                        className={cn(
                          "h-5 w-5 shrink-0",
                          data.paymentMethod === "Card"
                            ? "text-primary"
                            : "text-muted-foreground",
                        )}
                      />
                    ) : (
                      <Building2
                        className={cn(
                          "h-5 w-5 shrink-0",
                          isBankSelected
                            ? "text-primary"
                            : "text-muted-foreground",
                        )}
                      />
                    )}
                    <div>
                      <p
                        className={cn(
                          "text-sm font-semibold",
                          data.paymentMethod === method || isBankSelected
                            ? "text-primary"
                            : "text-foreground",
                        )}
                      >
                        {method === "Card"
                          ? "Debit / Credit Card"
                          : "Bank Transfer"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {method === "Card"
                          ? "Visa, Mastercard, etc."
                          : "Local (NGN) or International"}
                      </p>
                    </div>
                  </button>
                );
              },
            )}
          </div>
        </div>
      )}

      {/* Card flow */}
      {data.paymentMethod === "Card" && !isPaymentDone && (
        <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-3">
          <p className="text-sm font-semibold text-foreground flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-primary" />
            Card Details
          </p>
          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">
              Cardholder Name <span className="text-destructive">*</span>
            </Label>
            <Input
              placeholder="As printed on card"
              value={data.cardholderName}
              onChange={(e) => {
                set("cardholderName", e.target.value);
                clearCardError("cardholderName");
              }}
              className={cn(cardErrors.cardholderName && "border-destructive")}
              data-ocid="card-name-input"
            />
            {cardErrors.cardholderName && (
              <p className="text-xs text-destructive mt-1">
                {cardErrors.cardholderName}
              </p>
            )}
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">
              Card Number <span className="text-destructive">*</span>
            </Label>
            <Input
              placeholder="1234 5678 9012 3456"
              value={data.cardNumber}
              onChange={(e) => {
                set("cardNumber", formatCardNumber(e.target.value));
                clearCardError("cardNumber");
              }}
              maxLength={19}
              className={cn(
                "font-mono tracking-widest",
                cardErrors.cardNumber && "border-destructive",
              )}
              data-ocid="card-number-input"
            />
            {cardErrors.cardNumber && (
              <p className="text-xs text-destructive mt-1">
                {cardErrors.cardNumber}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">
                Expiry (MM/YY) <span className="text-destructive">*</span>
              </Label>
              <Input
                placeholder="MM/YY"
                value={data.cardExpiry}
                onChange={(e) => {
                  handleExpiryChange(e.target.value);
                  clearCardError("cardExpiry");
                }}
                maxLength={5}
                className={cn(
                  "font-mono",
                  cardErrors.cardExpiry && "border-destructive",
                )}
                data-ocid="card-expiry-input"
              />
              {cardErrors.cardExpiry && (
                <p className="text-xs text-destructive mt-1">
                  {cardErrors.cardExpiry}
                </p>
              )}
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">
                CVV <span className="text-destructive">*</span>
              </Label>
              <Input
                placeholder="123"
                type="password"
                value={data.cardCvv}
                onChange={(e) => {
                  set("cardCvv", e.target.value.replace(/\D/g, "").slice(0, 3));
                  clearCardError("cardCvv");
                }}
                maxLength={3}
                className={cn(
                  "font-mono",
                  cardErrors.cardCvv && "border-destructive",
                )}
                data-ocid="card-cvv-input"
              />
              {cardErrors.cardCvv && (
                <p className="text-xs text-destructive mt-1">
                  {cardErrors.cardCvv}
                </p>
              )}
            </div>
          </div>
          <Button
            type="button"
            onClick={handleCardPay}
            disabled={cardProcessing}
            className="w-full gap-2"
            data-ocid="card-pay-btn"
          >
            {cardProcessing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing payment…
              </>
            ) : (
              <>
                <CreditCard className="h-4 w-4" />
                Pay Now — {data.initCurrency}{" "}
                {Number(data.initAmount || 0).toLocaleString()}
              </>
            )}
          </Button>
        </div>
      )}

      {/* Bank Transfer flow */}
      {(data.paymentMethod === "BankTransferLocal" ||
        data.paymentMethod === "BankTransferInternational") &&
        !isPaymentDone && (
          <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-4">
            {/* Sub-tabs: Local / International */}
            <div className="flex rounded-lg border border-border overflow-hidden text-xs w-fit">
              <button
                type="button"
                onClick={() => set("paymentMethod", "BankTransferLocal")}
                className={cn(
                  "px-4 py-2 flex items-center gap-1.5 transition-smooth",
                  data.paymentMethod === "BankTransferLocal"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground",
                )}
                data-ocid="bank-local-tab"
              >
                <Building2 className="h-3 w-3" />
                Local (NGN)
              </button>
              <button
                type="button"
                onClick={() =>
                  set("paymentMethod", "BankTransferInternational")
                }
                className={cn(
                  "px-4 py-2 flex items-center gap-1.5 transition-smooth",
                  data.paymentMethod === "BankTransferInternational"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground",
                )}
                data-ocid="bank-intl-tab"
              >
                <Globe className="h-3 w-3" />
                International (USD/GBP/EUR)
              </button>
            </div>

            {/* Bank details */}
            {data.paymentMethod === "BankTransferLocal" ? (
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-2 text-sm">
                <p className="font-semibold text-primary text-xs uppercase tracking-wide mb-3">
                  NGN Bank Account Details
                </p>
                {[
                  ["Bank Name", "First Bank Nigeria"],
                  ["Account Name", "Waqf Protocol Escrow"],
                  ["Account Number", "3012345678"],
                  ["Reference Code", WAQF_REF],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <span className="text-muted-foreground text-xs">
                      {label}
                    </span>
                    <span className="font-mono font-semibold text-xs text-foreground">
                      {value}
                    </span>
                  </div>
                ))}
                <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded p-2 mt-2">
                  ⚠️ Always include your reference code in the transfer
                  narration.
                </p>
              </div>
            ) : (
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-2 text-sm">
                <p className="font-semibold text-primary text-xs uppercase tracking-wide mb-3">
                  International Bank Account Details
                </p>
                {[
                  ["Bank Name", "NatWest UK"],
                  ["Account Name", "Waqf Protocol International"],
                  ["IBAN", "GB29NWBK60161331926819"],
                  ["SWIFT / BIC", "NWBKGB2L"],
                  ["Reference Code", WAQF_REF],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <span className="text-muted-foreground text-xs">
                      {label}
                    </span>
                    <span className="font-mono font-semibold text-xs text-foreground">
                      {value}
                    </span>
                  </div>
                ))}
                <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded p-2 mt-2">
                  ⚠️ Always include your reference code in the transfer
                  narration.
                </p>
              </div>
            )}

            {/* Proof of payment upload */}
            <div>
              <Label className="text-sm font-medium">
                Upload Proof of Payment{" "}
                <span className="text-destructive">*</span>
              </Label>
              <p className="text-xs text-muted-foreground mt-0.5 mb-2">
                Attach a screenshot, PDF, or document confirming your transfer
                (JPG, PNG, PDF, Word).
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
                data-ocid="proof-upload-input"
              />
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={fileUploading}
                  className="gap-2 shrink-0"
                  data-ocid="proof-upload-btn"
                >
                  {fileUploading ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Uploading…
                    </>
                  ) : (
                    <>
                      <Upload className="h-3.5 w-3.5" />
                      Choose File
                    </>
                  )}
                </Button>
                {fileName && !fileUploading && (
                  <div className="flex items-center gap-1.5 text-xs">
                    <Check className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span className="text-foreground truncate max-w-[200px]">
                      {fileName}
                    </span>
                  </div>
                )}
                {!fileName && (
                  <span className="text-xs text-muted-foreground">
                    No file chosen
                  </span>
                )}
              </div>
              {/* Upload progress */}
              {fileUploading && (
                <div className="mt-2 rounded-full bg-muted h-1.5 overflow-hidden">
                  <div className="h-full bg-primary animate-pulse w-2/3 rounded-full" />
                </div>
              )}
            </div>
          </div>
        )}

      {/* Payment status indicator */}
      <div
        className={cn(
          "flex items-center gap-2 rounded-lg px-4 py-3 border text-sm font-semibold",
          isPaymentDone
            ? "bg-primary/10 border-primary/30 text-primary"
            : "bg-accent/10 border-accent/30 text-accent",
        )}
        data-ocid="payment-status-indicator"
      >
        {isPaymentDone ? (
          <>
            <Check className="h-4 w-4" />
            Payment Confirmed
          </>
        ) : (
          <>
            <Clock className="h-4 w-4" />
            Awaiting Payment
          </>
        )}
      </div>

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

// ─── Step 4: Review ────────────────────────────────────────────────────────────
const WAQF_TYPE_LABELS: Record<WaqfType, string> = {
  [WaqfType.Personal]: "Personal",
  [WaqfType.Business]: "Business",
  [WaqfType.Family]: "Family",
  [WaqfType.Joint]: "Joint",
};

const WAQF_TYPE_ICONS: Record<WaqfType, React.ElementType> = {
  [WaqfType.Personal]: User,
  [WaqfType.Business]: Briefcase,
  [WaqfType.Family]: Home,
  [WaqfType.Joint]: Users,
};

interface ReviewProps {
  step1: Step1Data;
  entries: BeneficiaryEntryForm[];
  step3: Step3Data;
  causes: Cause[];
}

function StepReview({ step1, entries, step3, causes }: ReviewProps) {
  const TypeIcon = WAQF_TYPE_ICONS[step1.waqfType];
  const typeLabel = WAQF_TYPE_LABELS[step1.waqfType];
  const isPaymentDone = step3.paymentStatus === "Completed";

  const paymentMethodLabel: Record<PaymentMethodForm, string> = {
    Card: "Debit / Credit Card",
    BankTransferLocal: "Bank Transfer (Local NGN)",
    BankTransferInternational: "Bank Transfer (International)",
  };

  return (
    <div className="space-y-4 text-sm">
      {/* Waqf Type + Perpetual banner */}
      <div className="flex items-center gap-3 rounded-xl bg-primary/8 border border-primary/20 px-4 py-3">
        <TypeIcon className="h-5 w-5 text-primary shrink-0" />
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">Waqf Type</p>
          <p className="font-semibold text-primary">{typeLabel} Waqf</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
          <InfinityIcon className="h-3 w-3" />
          Perpetual Endowment
        </div>
      </div>

      <div className="rounded-lg bg-muted/40 p-4 space-y-2">
        <h4 className="font-semibold text-foreground">Waqf Details</h4>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
          <span className="text-muted-foreground">Name</span>
          <span className="font-medium break-words min-w-0">{step1.name}</span>
          <span className="text-muted-foreground">Corpus</span>
          <span className="font-mono font-medium">
            {step1.currency} {Number(step1.corpusAmount).toLocaleString()}
          </span>
          <span className="text-muted-foreground">Duration</span>
          <span className="font-medium text-primary">
            Perpetual (No End Date)
          </span>
          <span className="text-muted-foreground">Description</span>
          <span className="text-foreground leading-snug break-words whitespace-pre-wrap min-w-0">
            {step1.description}
          </span>
        </div>
      </div>

      {/* Family: Succession Notes */}
      {step1.waqfType === WaqfType.Family && step1.successionNotes && (
        <div className="rounded-lg bg-primary/5 border border-primary/15 p-4 space-y-1">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <Home className="h-4 w-4 text-primary" />
            Succession Notes
          </h4>
          <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
            {step1.successionNotes}
          </p>
        </div>
      )}

      {/* Joint: Co-Founders */}
      {step1.waqfType === WaqfType.Joint && step1.coFounders.length > 0 && (
        <div className="rounded-lg bg-accent/5 border border-accent/20 p-4 space-y-2">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <Users className="h-4 w-4 text-accent" />
            Co-Founders ({step1.coFounders.length})
          </h4>
          <ul className="space-y-1.5">
            {step1.coFounders.map((cf) => (
              <li
                key={cf._rowId}
                className="flex items-start justify-between text-sm gap-2"
              >
                <span className="font-medium break-words min-w-0">
                  {cf.name || "—"}
                </span>
                {cf.role && (
                  <span className="text-muted-foreground text-xs shrink-0">
                    {cf.role}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Cause Allocations */}
      {step1.causeAllocations.length > 0 && (
        <div className="rounded-lg bg-muted/40 p-4 space-y-2">
          <h4 className="font-semibold text-foreground">Cause Allocations</h4>
          <div className="flex flex-wrap gap-2">
            {step1.causeAllocations.map((ca) => {
              const cause = causes.find((c) => c.id === ca.causeId);
              return (
                <Badge
                  key={ca.causeId.toString()}
                  variant="secondary"
                  className="gap-1.5"
                >
                  {cause?.name ?? ca.causeId.toString()}
                  <span className="font-mono font-bold text-accent">
                    {ca.percentage.toString()}%
                  </span>
                </Badge>
              );
            })}
          </div>
        </div>
      )}

      {/* Beneficiaries — mixed named + category */}
      {entries.length > 0 && (
        <div className="rounded-lg bg-muted/40 p-4 space-y-2">
          <h4 className="font-semibold text-foreground">Beneficiaries</h4>
          <ul className="space-y-1.5">
            {entries.map((e) => (
              <li
                key={e._rowId}
                className="flex items-center justify-between text-sm gap-2"
              >
                <span className="flex items-center gap-2 min-w-0">
                  {e.type === "named" ? (
                    <Badge
                      variant="secondary"
                      className="text-[9px] px-1.5 py-0 shrink-0"
                    >
                      <User className="h-2.5 w-2.5 mr-0.5" />
                      Individual
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="text-[9px] px-1.5 py-0 shrink-0 border-accent text-accent"
                    >
                      <Tag className="h-2.5 w-2.5 mr-0.5" />
                      Category
                    </Badge>
                  )}
                  <span className="font-medium break-words min-w-0">
                    {e.type === "named" ? e.name : e.categoryName}
                  </span>
                  {e.type === "named" && e.relationship && (
                    <span className="text-muted-foreground text-xs shrink-0">
                      · {e.relationship}
                    </span>
                  )}
                </span>
                <span className="font-mono font-semibold text-primary shrink-0">
                  {e.type === "named" ? e.allocationPct : e.allocationPercent}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Initial Contribution + Payment */}
      <div className="rounded-lg bg-muted/40 p-4 space-y-3">
        <h4 className="font-semibold text-foreground">
          Initial Contribution & Payment
        </h4>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
          <span className="text-muted-foreground">Amount</span>
          <span className="font-mono font-semibold text-primary">
            {step3.initCurrency}{" "}
            {Number(step3.initAmount || 0).toLocaleString()}
          </span>
          <span className="text-muted-foreground">Method</span>
          <span className="font-medium">
            {paymentMethodLabel[step3.paymentMethod]}
          </span>
          <span className="text-muted-foreground">Payment Status</span>
          <span
            className={cn(
              "font-semibold flex items-center gap-1",
              isPaymentDone ? "text-primary" : "text-accent",
            )}
          >
            {isPaymentDone ? (
              <>
                <Check className="h-3.5 w-3.5" /> Confirmed
              </>
            ) : (
              <>
                <Clock className="h-3.5 w-3.5" /> Pending
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Main Wizard ───────────────────────────────────────────────────────────────
export function CreateWaqfWizard({
  onSuccess,
  onCancel,
}: CreateWaqfWizardProps) {
  const [step, setStep] = useState(1);
  const [step1, setStep1] = useState<Step1Data>({
    waqfType: WaqfType.Business,
    name: "",
    description: "",
    corpusAmount: "",
    currency: "NGN",
    causeAllocations: [],
    successionNotes: "",
    coFounders: [],
  });
  const [step1Errors, setStep1Errors] = useState<Step1Errors>({});
  const [entries, setEntries] = useState<BeneficiaryEntryForm[]>([]);
  const [entriesError, setEntriesError] = useState("");
  const [step3, setStep3] = useState<Step3Data>({
    initAmount: "",
    initCurrency: "NGN",
    paymentMethod: "Card",
    paymentStatus: "Pending",
    proofOfPaymentUrl: "",
    contributionId: null,
    cardholderName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    bankSubtype: "local",
  });
  const [step3Error, setStep3Error] = useState("");

  const { data: causesData } = useAllCauses();
  const causes =
    causesData && causesData.length > 0 ? causesData : generateSampleCauses();

  const { mutateAsync: createWaqf, isPending } = useCreateWaqf();
  const { mutateAsync: addContribution } = useAddContribution();
  const { mutateAsync: updatePaymentStatus } =
    useUpdateContributionPaymentStatus();
  const { mutateAsync: submitWaqfForApproval } = useSubmitWaqf();

  // Sync currency with step3
  function handleStep1Change(data: Step1Data) {
    setStep1(data);
    if (step3.paymentStatus !== "Completed") {
      setStep3((prev) => ({ ...prev, initCurrency: data.currency }));
    }
  }

  function validateStep1(): boolean {
    const errs: Step1Errors = {};
    if (!step1.name.trim()) errs.name = "Waqf name is required.";
    if (!step1.description.trim())
      errs.description = "Description is required.";
    if (!step1.corpusAmount || Number(step1.corpusAmount) <= 0)
      errs.corpusAmount = "Enter a valid corpus amount.";
    if (step1.causeAllocations.length > 0) {
      const total = step1.causeAllocations.reduce(
        (sum, ca) => sum + Number(ca.percentage),
        0,
      );
      if (total !== 100)
        errs.causeAllocations = `Cause allocation total must be 100% (currently ${total}%).`;
    }
    setStep1Errors(errs);
    return Object.keys(errs).length === 0;
  }

  function validateStep2(): boolean {
    if (entries.length === 0) {
      setEntriesError("Add at least one beneficiary or category.");
      return false;
    }
    const total = entries.reduce((sum, e) => {
      return sum + (e.type === "named" ? e.allocationPct : e.allocationPercent);
    }, 0);
    if (total !== 100) {
      setEntriesError(
        `Beneficiary allocations must total 100% (currently ${total}%).`,
      );
      return false;
    }
    const invalid = entries.find((e) => {
      if (e.type === "named") return !e.name.trim();
      return !e.categoryName.trim();
    });
    if (invalid) {
      setEntriesError("All beneficiaries must have a name or category.");
      return false;
    }
    setEntriesError("");
    return true;
  }

  function validateStep3(): boolean {
    if (!step3.initAmount || Number(step3.initAmount) <= 0) {
      setStep3Error("Enter a valid initial contribution amount.");
      return false;
    }
    if (step3.paymentStatus !== "Completed") {
      setStep3Error("Please complete your payment before proceeding.");
      return false;
    }
    setStep3Error("");
    return true;
  }

  function handleNext() {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    if (step === 3 && !validateStep3()) return;
    setStep((s) => s + 1);
  }

  function handleBack() {
    setStep((s) => Math.max(1, s - 1));
  }

  // Convert frontend BeneficiaryEntryForm[] to backend BeneficiaryEntry[]
  function toBeneficiaryEntries(): BeneficiaryEntry[] {
    return entries.map((e): BeneficiaryEntry => {
      if (e.type === "named") {
        return {
          __kind__: "Named" as const,
          Named: {
            name: e.name,
            relationship: e.relationship,
            allocationPct: BigInt(e.allocationPct),
          },
        };
      }
      const cat: BeneficiaryEntry = {
        __kind__: "Category" as const,
        Category: {
          categoryName: e.categoryName,
          allocationPercent: BigInt(e.allocationPercent),
          ...(e.description ? { description: e.description } : {}),
        },
      };
      return cat;
    });
  }

  async function handleSubmit() {
    if (step3.paymentStatus !== "Completed") {
      toast.error("Payment not confirmed", {
        description: "Please complete payment before submitting.",
      });
      return;
    }
    try {
      const waqf = await createWaqf({
        name: step1.name,
        description: step1.description,
        corpusAmount: BigInt(Math.round(Number(step1.corpusAmount))),
        currency: step1.currency as Currency,
        instrumentType: InstrumentType.Murabaha,
        waqfType: step1.waqfType,
        successionNotes: step1.successionNotes
          ? step1.successionNotes
          : undefined,
        coFounders: step1.coFounders.map((cf) => `${cf.name}|${cf.role}`),
        causeAllocations: step1.causeAllocations,
        beneficiaryEntries: toBeneficiaryEntries(),
      });

      // Activate the waqf immediately for card payments.
      // Bank transfer waqfs stay in draft/pending until Admin approves the proof.
      const isCardPayment = step3.paymentMethod === "Card";

      // Register the contribution record.
      // Card payments → Completed immediately.
      // Bank transfers → Pending until Admin approves the uploaded proof.
      const paymentMethodMap: Record<
        PaymentMethodForm,
        (typeof PaymentMethod)[keyof typeof PaymentMethod]
      > = {
        Card: PaymentMethod.Card,
        BankTransferLocal: PaymentMethod.BankTransferLocal,
        BankTransferInternational: PaymentMethod.BankTransferInternational,
      };

      const contribution = await addContribution({
        waqfId: waqf.id,
        amount: BigInt(Math.round(Number(step3.initAmount))),
        currency: step3.initCurrency as Currency,
        instrumentType: InstrumentType.Murabaha,
        notes: "Initial corpus contribution",
        transactionId: generateTxnId(),
        paymentMethod: paymentMethodMap[step3.paymentMethod],
        paymentStatus: isCardPayment
          ? PaymentStatus.Completed
          : PaymentStatus.Pending,
        proofOfPaymentUrl: step3.proofOfPaymentUrl || undefined,
      });

      // For card payments, explicitly update status to Completed (backend may default to Pending).
      // For bank transfers, leave as Pending — Admin will approve.
      if (isCardPayment) {
        await updatePaymentStatus({
          contributionId: contribution.id,
          status: PaymentStatus.Completed,
          proofUrl: undefined,
        });
      } else if (step3.proofOfPaymentUrl) {
        // Store proof URL for admin review without changing status
        await updatePaymentStatus({
          contributionId: contribution.id,
          status: PaymentStatus.Pending,
          proofUrl: step3.proofOfPaymentUrl,
        });
      }

      if (isCardPayment) {
        try {
          await submitWaqfForApproval(waqf.id);
        } catch {
          // Non-fatal — waqf is created; activation may complete via admin panel
        }
      }

      toast.success(
        isCardPayment
          ? "Waqf created and activated!"
          : "Waqf created — pending payment confirmation",
        {
          description: isCardPayment
            ? `"${step1.name}" is now active and ready for yield generation.`
            : `"${step1.name}" will become active once Admin confirms your bank transfer.`,
        },
      );
      onSuccess();
    } catch {
      toast.error("Failed to create waqf", {
        description: "Please try again or contact support.",
      });
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Step indicator */}
      <div className="flex items-center gap-0">
        {STEPS.map((s, idx) => (
          <div key={s.id} className="flex items-center flex-1 min-w-0">
            <div className="flex flex-col items-center">
              <div
                className={`h-9 w-9 rounded-full border-2 flex items-center justify-center text-sm font-bold transition-smooth ${
                  step > s.id
                    ? "bg-primary border-primary text-primary-foreground"
                    : step === s.id
                      ? "bg-primary/10 border-primary text-primary"
                      : "bg-muted border-border text-muted-foreground"
                }`}
              >
                {step > s.id ? <Check className="h-4 w-4" /> : s.id}
              </div>
              <div className="mt-1 text-center">
                <p
                  className={`text-xs font-semibold leading-tight ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {s.label}
                </p>
                <p className="text-xs text-muted-foreground">{s.sublabel}</p>
              </div>
            </div>
            {idx < STEPS.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-1 mb-5 ${step > s.id ? "bg-primary" : "bg-border"}`}
              />
            )}
          </div>
        ))}
      </div>

      <Separator />

      {/* Step content */}
      <div className="min-h-[300px]">
        {step === 1 && (
          <StepDetails
            data={step1}
            onChange={handleStep1Change}
            causes={causes}
            errors={step1Errors}
          />
        )}
        {step === 2 && (
          <StepBeneficiaries
            entries={entries}
            onChange={setEntries}
            error={entriesError}
          />
        )}
        {step === 3 && (
          <StepContribution
            data={step3}
            onChange={setStep3}
            waqfCurrency={step1.currency}
            error={step3Error}
          />
        )}
        {step === 4 && (
          <StepReview
            step1={step1}
            entries={entries}
            step3={step3}
            causes={causes}
          />
        )}
      </div>

      <Separator />

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={step === 1 ? onCancel : handleBack}
          className="gap-1.5"
          data-ocid="wizard-back-btn"
        >
          <ChevronLeft className="h-4 w-4" />
          {step === 1 ? "Cancel" : "Back"}
        </Button>

        {step < 4 ? (
          <Button
            type="button"
            onClick={handleNext}
            disabled={step === 3 && step3.paymentStatus !== "Completed"}
            className="gap-1.5"
            data-ocid="wizard-next-btn"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={isPending || step3.paymentStatus !== "Completed"}
            className="gap-1.5"
            data-ocid="wizard-submit-btn"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Creating…
              </>
            ) : (
              <>
                <Check className="h-4 w-4" />
                Create Waqf
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
