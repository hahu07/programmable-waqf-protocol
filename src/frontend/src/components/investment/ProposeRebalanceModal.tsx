import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useProposeRebalance } from "../../hooks/useInvestment";
import { Currency, InstrumentType, type Waqf, WaqfStatus } from "../../types";

interface AllocationRow {
  instrumentType: InstrumentType;
  amount: string;
  currency: Currency;
}

const INSTRUMENT_OPTIONS = [
  { value: InstrumentType.Sukuk, label: "Sukuk" },
  { value: InstrumentType.Murabaha, label: "Murabaha" },
  { value: InstrumentType.Ijara, label: "Ijara" },
  { value: InstrumentType.Musharakah, label: "Musharakah" },
  { value: InstrumentType.CommodityMurabaha, label: "Commodity Murabaha" },
];

const CURRENCY_OPTIONS = [
  { value: Currency.NGN, label: "NGN (₦)" },
  { value: Currency.USD, label: "USD ($)" },
  { value: Currency.GBP, label: "GBP (£)" },
  { value: Currency.EUR, label: "EUR (€)" },
];

interface ProposeRebalanceModalProps {
  open: boolean;
  onClose: () => void;
  waqfs: Waqf[];
}

export function ProposeRebalanceModal({
  open,
  onClose,
  waqfs,
}: ProposeRebalanceModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstFocusRef = useRef<HTMLSelectElement>(null);
  const proposeRebalance = useProposeRebalance();

  const activeWaqfs = waqfs.filter((w) => w.status === WaqfStatus.Active);

  const [selectedWaqfId, setSelectedWaqfId] = useState<string>(
    activeWaqfs[0]?.id.toString() ?? "",
  );
  const [rows, setRows] = useState<AllocationRow[]>([
    {
      instrumentType: InstrumentType.Sukuk,
      amount: "",
      currency: Currency.NGN,
    },
  ]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (open) {
      dialogRef.current?.showModal();
      setTimeout(() => firstFocusRef.current?.focus(), 50);
      setSelectedWaqfId(activeWaqfs[0]?.id.toString() ?? "");
      setRows([
        {
          instrumentType: InstrumentType.Sukuk,
          amount: "",
          currency: Currency.NGN,
        },
      ]);
      setNotes("");
    } else {
      dialogRef.current?.close();
    }
  }, [open, activeWaqfs]);

  function addRow() {
    setRows((prev) => [
      ...prev,
      {
        instrumentType: InstrumentType.Murabaha,
        amount: "",
        currency: Currency.NGN,
      },
    ]);
  }

  function removeRow(idx: number) {
    setRows((prev) => prev.filter((_, i) => i !== idx));
  }

  function updateRow(idx: number, patch: Partial<AllocationRow>) {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedWaqfId) {
      toast.error("Please select a waqf.");
      return;
    }
    const validRows = rows.filter((r) => r.amount.trim() !== "");
    if (validRows.length === 0) {
      toast.error("At least one instrument allocation is required.");
      return;
    }

    const now = BigInt(Date.now()) * BigInt(1_000_000);
    proposeRebalance.mutate(
      {
        waqfId: BigInt(selectedWaqfId),
        instruments: validRows.map((r) => ({
          instrumentType: r.instrumentType,
          amountInvested: BigInt(Math.round(Number(r.amount) * 100)),
          currency: r.currency,
          dateInvested: now,
          currentValue: BigInt(Math.round(Number(r.amount) * 100)),
          yieldAccrued: BigInt(0),
        })),
        notes: notes.trim() || undefined,
      },
      {
        onSuccess: () => {
          toast.success("Rebalance proposal submitted.");
          onClose();
        },
        onError: () => toast.error("Failed to submit proposal."),
      },
    );
  }

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-auto w-full max-w-lg rounded-2xl border border-border bg-card p-0 shadow-2xl backdrop:bg-black/50"
      onClose={onClose}
      data-ocid="propose-rebalance-modal"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-6 py-4">
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Propose Portfolio Rebalance
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Shariah Board approval required before execution
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {/* Waqf selector */}
        <div className="space-y-1.5">
          <Label htmlFor="rebalance-waqf-select">Select Waqf</Label>
          <select
            id="rebalance-waqf-select"
            ref={firstFocusRef}
            value={selectedWaqfId}
            onChange={(e) => setSelectedWaqfId(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            data-ocid="rebalance-waqf-select"
          >
            {activeWaqfs.length === 0 && (
              <option value="">No active waqfs available</option>
            )}
            {activeWaqfs.map((w) => (
              <option key={w.id.toString()} value={w.id.toString()}>
                {w.name} ({w.currency})
              </option>
            ))}
          </select>
        </div>

        {/* Instrument rows */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label>Instrument Allocations</Label>
            <button
              type="button"
              onClick={addRow}
              className="flex items-center gap-1 text-xs text-primary hover:underline font-medium"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              Add instrument
            </button>
          </div>

          <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
            {rows.map((row, idx) => (
              <div
                key={`row-${row.instrumentType}-${idx}-${row.currency}`}
                className="flex items-center gap-2 rounded-lg border border-border bg-muted/30 p-2"
              >
                <select
                  value={row.instrumentType}
                  onChange={(e) =>
                    updateRow(idx, {
                      instrumentType: e.target.value as InstrumentType,
                    })
                  }
                  className="flex-1 rounded border border-input bg-background px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  aria-label="Instrument type"
                >
                  {INSTRUMENT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Amount"
                  value={row.amount}
                  onChange={(e) => updateRow(idx, { amount: e.target.value })}
                  className="w-28 rounded border border-input bg-background px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  aria-label="Amount"
                />
                <select
                  value={row.currency}
                  onChange={(e) =>
                    updateRow(idx, { currency: e.target.value as Currency })
                  }
                  className="w-20 rounded border border-input bg-background px-2 py-1.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
                  aria-label="Currency"
                >
                  {CURRENCY_OPTIONS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
                {rows.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRow(idx)}
                    aria-label="Remove row"
                    className="rounded p-1 text-destructive hover:bg-destructive/10 transition-smooth"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-1.5">
          <Label htmlFor="rebalance-notes">Admin Notes (optional)</Label>
          <Textarea
            id="rebalance-notes"
            placeholder="Rationale for rebalancing — e.g. reduce Ijara exposure, increase Sukuk allocation for stability."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="resize-none text-sm"
            data-ocid="rebalance-notes-input"
          />
        </div>

        {/* Compliance notice */}
        <div className="rounded-lg border border-primary/20 bg-primary/5 px-3 py-2.5">
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">
              Shariah compliance:{" "}
            </span>
            This proposal will be reviewed by the Shariah Board before
            execution. Only Shariah-approved instruments are permitted.
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            data-ocid="rebalance-modal-cancel"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={proposeRebalance.isPending || !selectedWaqfId}
            data-ocid="rebalance-modal-submit"
          >
            {proposeRebalance.isPending ? "Submitting…" : "Submit Proposal"}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
