import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  Loader2,
  UserCheck,
  UserX,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useConfirmHeirDeceased,
  useGetSuccessionRules,
} from "../../hooks/useSuccession";
import type { HeirRole, HeirSlot, Waqf } from "../../types";

interface AdminSuccessionModalProps {
  waqf: Waqf | null;
  open: boolean;
  onClose: () => void;
}

function HeirInfo({
  label,
  heir,
}: {
  label: string;
  heir: HeirSlot | null;
}) {
  return (
    <div className="rounded-lg border border-border bg-muted/30 p-3 space-y-1.5">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        {label}
      </p>
      {heir ? (
        <>
          <p className="font-semibold text-foreground text-sm">{heir.name}</p>
          <p className="text-xs text-muted-foreground">{heir.relationship}</p>
          <p className="text-xs text-muted-foreground">{heir.contact}</p>
          <Badge
            variant="outline"
            className={
              heir.status === "Active"
                ? "text-xs border-primary/40 text-primary bg-primary/5"
                : "text-xs border-destructive/40 text-destructive bg-destructive/5"
            }
          >
            {heir.status}
          </Badge>
        </>
      ) : (
        <p className="text-xs text-muted-foreground italic">
          Not yet designated
        </p>
      )}
    </div>
  );
}

export function AdminSuccessionModal({
  waqf,
  open,
  onClose,
}: AdminSuccessionModalProps) {
  const { data: rules, isLoading } = useGetSuccessionRules(
    waqf ? waqf.id : null,
  );
  const confirmDeceased = useConfirmHeirDeceased();

  const [selectedRole, setSelectedRole] = useState<HeirRole>("Primary");
  const [confirmed, setConfirmed] = useState(false);
  const [notes, setNotes] = useState("");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleClose() {
    setSelectedRole("Primary");
    setConfirmed(false);
    setNotes("");
    setSuccessMessage(null);
    onClose();
  }

  async function handleConfirmDeath() {
    if (!waqf || !confirmed) return;
    try {
      const updated = await confirmDeceased.mutateAsync({
        waqfId: waqf.id,
        heirRole: selectedRole,
        notes: notes.trim() || null,
      });

      if (selectedRole === "Primary") {
        const newPrimary = updated.primaryHeir;
        setSuccessMessage(
          newPrimary
            ? `Backup heir "${newPrimary.name}" has been automatically promoted to primary heir. Please designate a new backup heir on the succession page.`
            : "Primary heir confirmed deceased. No backup was on file — please designate a new primary heir on the succession page.",
        );
      } else {
        setSuccessMessage(
          "Backup heir confirmed deceased. You may designate a new backup heir on the succession page.",
        );
      }

      toast.success("Succession triggered", {
        description: `Heir death confirmed for ${waqf.name}.`,
      });
    } catch {
      toast.error("Failed to confirm", { description: "Please try again." });
    }
  }

  const canSubmit =
    confirmed &&
    (selectedRole === "Primary" ? !!rules?.primaryHeir : !!rules?.backupHeir);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="max-w-lg w-full max-h-[90vh] overflow-y-auto"
        data-ocid="admin-succession-modal"
      >
        <DialogHeader>
          <DialogTitle className="text-heading flex items-center gap-2">
            <GitBranch className="h-5 w-5 text-primary flex-shrink-0" />
            <span className="truncate">
              Succession — {waqf?.name ?? "Family Waqf"}
            </span>
          </DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-10">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        ) : successMessage ? (
          <div className="space-y-4 py-2">
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground leading-relaxed">
                {successMessage}
              </p>
            </div>
            <Button
              className="w-full"
              onClick={handleClose}
              data-ocid="succession-modal-close-btn"
            >
              Close
            </Button>
          </div>
        ) : (
          <div className="space-y-5 mt-2">
            {/* Current heirs */}
            <Card className="border-border">
              <CardHeader className="pb-2 pt-3 px-4">
                <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 text-primary" />
                  Current Succession Chain
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4 grid grid-cols-2 gap-3">
                <HeirInfo
                  label="Primary Heir"
                  heir={rules?.primaryHeir ?? null}
                />
                <HeirInfo
                  label="Backup Heir"
                  heir={rules?.backupHeir ?? null}
                />
              </CardContent>
            </Card>

            <Separator />

            {/* Confirm Heir Deceased */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <UserX className="h-4 w-4 text-destructive" />
                <p className="text-sm font-semibold text-foreground">
                  Confirm Heir Deceased
                </p>
              </div>

              <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 flex gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                  This action is irreversible. Confirming a primary heir's death
                  will automatically promote the backup heir to primary.
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Which heir has passed away?
                </Label>
                <RadioGroup
                  value={selectedRole}
                  onValueChange={(v) => setSelectedRole(v as HeirRole)}
                  className="space-y-2"
                  data-ocid="heir-role-radio"
                >
                  <div className="flex items-center gap-3 rounded-md border border-border p-3 cursor-pointer hover:bg-muted/30 transition-colors">
                    <RadioGroupItem value="Primary" id="role-primary" />
                    <Label
                      htmlFor="role-primary"
                      className="cursor-pointer flex-1"
                    >
                      <span className="font-semibold text-sm text-foreground">
                        Primary Heir
                      </span>
                      {rules?.primaryHeir && (
                        <span className="text-muted-foreground ml-2 text-xs">
                          — {rules.primaryHeir.name}
                        </span>
                      )}
                    </Label>
                  </div>
                  <div className="flex items-center gap-3 rounded-md border border-border p-3 cursor-pointer hover:bg-muted/30 transition-colors">
                    <RadioGroupItem
                      value="Backup"
                      id="role-backup"
                      disabled={!rules?.backupHeir}
                    />
                    <Label
                      htmlFor="role-backup"
                      className="cursor-pointer flex-1"
                    >
                      <span
                        className={`font-semibold text-sm ${!rules?.backupHeir ? "text-muted-foreground" : "text-foreground"}`}
                      >
                        Backup Heir
                      </span>
                      {rules?.backupHeir ? (
                        <span className="text-muted-foreground ml-2 text-xs">
                          — {rules.backupHeir.name}
                        </span>
                      ) : (
                        <span className="text-muted-foreground ml-2 text-xs">
                          (not designated)
                        </span>
                      )}
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="death-notes"
                  className="text-xs text-muted-foreground"
                >
                  Administrative Notes (optional)
                </Label>
                <Textarea
                  id="death-notes"
                  placeholder="Reference documents, confirmation source, date of death..."
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  data-ocid="death-notes-input"
                />
              </div>

              <div className="flex items-start gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-3">
                <Checkbox
                  id="confirm-death"
                  checked={confirmed}
                  onCheckedChange={(c) => setConfirmed(!!c)}
                  data-ocid="confirm-death-checkbox"
                  className="mt-0.5 border-destructive/40"
                />
                <Label
                  htmlFor="confirm-death"
                  className="text-sm text-foreground cursor-pointer leading-relaxed"
                >
                  I confirm this heir has passed away and this succession event
                  should be permanently recorded on the platform.
                </Label>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleClose}
              >
                <X className="h-4 w-4 mr-1.5" />
                Cancel
              </Button>
              <Button
                variant="destructive"
                className="flex-1"
                disabled={!canSubmit || confirmDeceased.isPending}
                onClick={handleConfirmDeath}
                data-ocid="confirm-death-btn"
              >
                {confirmDeceased.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <UserX className="h-4 w-4 mr-1.5" />
                    Confirm Death & Trigger Succession
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
