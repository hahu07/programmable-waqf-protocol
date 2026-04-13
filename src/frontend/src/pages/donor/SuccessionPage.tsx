import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Edit2,
  GitBranch,
  Home,
  Loader2,
  PlusCircle,
  Shield,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../../components/Layout";
import {
  useGetSuccessionRules,
  useListSuccessionEvents,
  useSetSuccessionRules,
} from "../../hooks/useSuccession";
import { useMyWaqfs } from "../../hooks/useWaqfs";
import { generateSampleWaqfs } from "../../lib/sampleData";
import type { HeirSlot, SuccessionEvent, SuccessionRules } from "../../types";
import { WaqfType } from "../../types";

type HeirFormData = {
  name: string;
  contact: string;
  relationship: string;
};

const EMPTY_FORM: HeirFormData = { name: "", contact: "", relationship: "" };

function formatTs(ts: bigint): string {
  return new Date(Number(ts / BigInt(1_000_000))).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTsFull(ts: bigint): string {
  return new Date(Number(ts / BigInt(1_000_000))).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const EVENT_LABELS: Record<SuccessionEvent["eventType"], string> = {
  HeirDesignated: "Heir Designated",
  HeirDeceasedConfirmed: "Death Confirmed",
  BackupPromotedToPrimary: "Promoted to Primary",
  NewBackupDesignated: "New Backup Designated",
};

const EVENT_COLORS: Record<SuccessionEvent["eventType"], string> = {
  HeirDesignated: "border-primary/40 text-primary bg-primary/5",
  HeirDeceasedConfirmed:
    "border-destructive/40 text-destructive bg-destructive/5",
  BackupPromotedToPrimary: "border-accent/40 text-accent bg-accent/5",
  NewBackupDesignated: "border-primary/40 text-primary bg-primary/5",
};

interface HeirCardProps {
  label: string;
  description: string;
  heir: HeirSlot | null;
  onEdit: () => void;
}

function HeirCard({ label, description, heir, onEdit }: HeirCardProps) {
  return (
    <Card className="card-elevated">
      <div className="h-1 w-full rounded-t-lg bg-gradient-to-r from-primary/50 via-accent/50 to-primary/20" />
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-primary" />
            <span className="font-semibold text-sm text-foreground font-display">
              {label}
            </span>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="h-7 gap-1.5 text-xs"
            onClick={onEdit}
            data-ocid={`edit-${label.toLowerCase().replace(" ", "-")}-btn`}
          >
            {heir ? (
              <>
                <Edit2 className="h-3 w-3" />
                Edit
              </>
            ) : (
              <>
                <PlusCircle className="h-3 w-3" />
                Add
              </>
            )}
          </Button>
        </div>

        {heir ? (
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-foreground text-base font-display">
                  {heir.name}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {heir.relationship}
                </p>
                <p className="text-xs text-muted-foreground">{heir.contact}</p>
              </div>
              <Badge
                variant="outline"
                className={
                  heir.status === "Active"
                    ? "border-primary/40 text-primary bg-primary/5 text-xs shrink-0"
                    : "border-destructive/40 text-destructive bg-destructive/5 text-xs shrink-0"
                }
              >
                {heir.status}
              </Badge>
            </div>
          </div>
        ) : (
          <div
            className="rounded-lg border border-dashed border-border bg-muted/20 py-6 flex flex-col items-center gap-2 text-center"
            data-ocid={`${label.toLowerCase().replace(" ", "-")}-empty`}
          >
            <Users className="h-6 w-6 text-muted-foreground/40" />
            <p className="text-xs text-muted-foreground">Not yet designated</p>
          </div>
        )}

        <p className="text-xs text-muted-foreground leading-relaxed border-t border-border pt-3">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

interface HeirEditModalProps {
  label: string;
  initial: HeirSlot | null;
  open: boolean;
  onSave: (data: HeirFormData) => void;
  onClose: () => void;
  isSaving: boolean;
}

function HeirEditModal({
  label,
  initial,
  open,
  onSave,
  onClose,
  isSaving,
}: HeirEditModalProps) {
  const [form, setForm] = useState<HeirFormData>(
    initial
      ? {
          name: initial.name,
          contact: initial.contact,
          relationship: initial.relationship,
        }
      : EMPTY_FORM,
  );
  const [errors, setErrors] = useState<Partial<HeirFormData>>({});

  useEffect(() => {
    setForm(
      initial
        ? {
            name: initial.name,
            contact: initial.contact,
            relationship: initial.relationship,
          }
        : EMPTY_FORM,
    );
    setErrors({});
  }, [initial]);

  function validate(): boolean {
    const e: Partial<HeirFormData> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.contact.trim()) e.contact = "Contact is required";
    if (!form.relationship.trim()) e.relationship = "Relationship is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-md"
        data-ocid={`heir-edit-modal-${label.toLowerCase().replace(" ", "-")}`}
      >
        <DialogHeader>
          <DialogTitle className="text-heading flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-primary" />
            {initial ? `Edit ${label}` : `Add ${label}`}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="heir-name">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="heir-name"
              placeholder="e.g. Ibrahim Al-Hassan"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              aria-invalid={!!errors.name}
              data-ocid="heir-name-input"
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="heir-relationship">
              Relationship <span className="text-destructive">*</span>
            </Label>
            <Input
              id="heir-relationship"
              placeholder="e.g. Eldest Son, Daughter, Nephew"
              value={form.relationship}
              onChange={(e) =>
                setForm((f) => ({ ...f, relationship: e.target.value }))
              }
              aria-invalid={!!errors.relationship}
              data-ocid="heir-relationship-input"
            />
            {errors.relationship && (
              <p className="text-xs text-destructive">{errors.relationship}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="heir-contact">
              Contact <span className="text-destructive">*</span>
            </Label>
            <Input
              id="heir-contact"
              placeholder="Email address or phone number"
              value={form.contact}
              onChange={(e) =>
                setForm((f) => ({ ...f, contact: e.target.value }))
              }
              aria-invalid={!!errors.contact}
              data-ocid="heir-contact-input"
            />
            {errors.contact && (
              <p className="text-xs text-destructive">{errors.contact}</p>
            )}
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={isSaving}
            >
              <X className="h-4 w-4 mr-1.5" />
              Cancel
            </Button>
            <Button
              className="flex-1"
              onClick={() => validate() && onSave(form)}
              disabled={isSaving}
              data-ocid="save-heir-btn"
            >
              {isSaving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-1.5" />
                  Save Heir
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function SuccessionPage() {
  const params = useParams({ strict: false }) as { waqfId?: string };
  const navigate = useNavigate();
  const waqfId = params.waqfId ? BigInt(params.waqfId) : null;

  const { data: waqfsData } = useMyWaqfs();
  const waqfs = waqfsData?.length ? waqfsData : generateSampleWaqfs();
  const waqf = waqfs.find((w) => w.id === waqfId) ?? null;

  const { data: rules, isLoading: rulesLoading } =
    useGetSuccessionRules(waqfId);
  const { data: events, isLoading: eventsLoading } =
    useListSuccessionEvents(waqfId);
  const setRules = useSetSuccessionRules();

  const [editingPrimary, setEditingPrimary] = useState(false);
  const [editingBackup, setEditingBackup] = useState(false);

  // Redirect if not Family waqf
  useEffect(() => {
    if (waqf && waqf.waqfType !== WaqfType.Family) {
      void navigate({ to: "/donor/waqfs" });
    }
  }, [waqf, navigate]);

  async function savePrimary(data: HeirFormData) {
    if (!waqfId) return;
    const currentRules = rules as SuccessionRules | null | undefined;
    try {
      await setRules.mutateAsync({
        waqfId,
        primaryHeir: { ...data, status: "Active" },
        backupHeir: currentRules?.backupHeir ?? null,
      });
      toast.success("Primary heir saved");
      setEditingPrimary(false);
    } catch {
      toast.error("Failed to save", { description: "Please try again." });
    }
  }

  async function saveBackup(data: HeirFormData) {
    if (!waqfId) return;
    const currentRules = rules as SuccessionRules | null | undefined;
    try {
      await setRules.mutateAsync({
        waqfId,
        primaryHeir: currentRules?.primaryHeir ?? null,
        backupHeir: { ...data, status: "Active" },
      });
      toast.success("Backup heir saved");
      setEditingBackup(false);
    } catch {
      toast.error("Failed to save", { description: "Please try again." });
    }
  }

  const hasRules = !!(rules?.primaryHeir || rules?.backupHeir);

  return (
    <Layout
      title="Succession Rules"
      subtitle={waqf ? waqf.name : "Family Waqf"}
    >
      <div className="p-6 space-y-6 max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link
            to="/donor/waqfs"
            className="hover:text-foreground transition-colors flex items-center gap-1"
          >
            <Home className="h-3 w-3" />
            My Waqfs
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground truncate max-w-[160px]">
            {waqf?.name ?? "…"}
          </span>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">Succession Rules</span>
        </nav>

        {/* Page header with Islamic decoration */}
        <div className="relative rounded-xl border border-border bg-card overflow-hidden">
          {/* Geometric accent pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  45deg,
                  currentColor,
                  currentColor 1px,
                  transparent 1px,
                  transparent 12px
                )`,
              }}
            />
          </div>
          <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary/40" />
          <div className="relative p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2.5">
                <GitBranch className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  Family Succession Plan
                </h2>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Define who inherits the management of this waqf
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {hasRules ? (
                <Badge
                  variant="outline"
                  className="border-primary/40 text-primary bg-primary/5 gap-1.5"
                  data-ocid="succession-status-set"
                >
                  <CheckCircle2 className="h-3 w-3" />
                  Rules Set
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="border-yellow-300 text-[#f59e0b] bg-yellow-50 gap-1.5"
                  data-ocid="succession-status-unset"
                >
                  <Shield className="h-3 w-3" />
                  Not Configured
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Heirs grid */}
        {rulesLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-52 rounded-xl" />
            <Skeleton className="h-52 rounded-xl" />
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <HeirCard
              label="Primary Heir"
              description="First in line to assume management of this waqf upon the founding donor's passing."
              heir={rules?.primaryHeir ?? null}
              onEdit={() => setEditingPrimary(true)}
            />
            <HeirCard
              label="Backup Heir"
              description="If the primary heir passes away and is confirmed by an administrator, the backup heir automatically becomes the primary heir."
              heir={rules?.backupHeir ?? null}
              onEdit={() => setEditingBackup(true)}
            />
          </motion.div>
        )}

        {rules?.lastUpdated && (
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Calendar className="h-3 w-3" />
            Last updated: {formatTs(rules.lastUpdated)} by{" "}
            <span className="font-mono">
              {rules.lastUpdatedBy.slice(0, 10)}…
            </span>
          </p>
        )}

        <Separator />

        {/* Succession Events Timeline */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <h3 className="font-display text-base font-semibold text-foreground">
              Succession Event History
            </h3>
          </div>

          {eventsLoading ? (
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-16 rounded-lg" />
              ))}
            </div>
          ) : !events?.length ? (
            <div
              className="rounded-xl border border-dashed border-border bg-muted/20 py-10 flex flex-col items-center gap-2 text-center"
              data-ocid="empty-events-state"
            >
              <Clock className="h-8 w-8 text-muted-foreground/30" />
              <p className="text-sm font-medium text-muted-foreground">
                No succession events recorded yet
              </p>
              <p className="text-xs text-muted-foreground max-w-xs">
                Events will appear here when heirs are designated or succession
                transitions occur.
              </p>
            </div>
          ) : (
            <div className="space-y-2" data-ocid="succession-events-list">
              {events.map((event, i) => (
                <motion.div
                  key={event.id.toString()}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="flex gap-3 rounded-lg border border-border bg-card p-3"
                  data-ocid="succession-event-row"
                >
                  <div className="flex flex-col items-center gap-1 pt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary/60 shrink-0" />
                    {i < events.length - 1 && (
                      <div className="w-px flex-1 bg-border min-h-[16px]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <Badge
                        variant="outline"
                        className={`text-xs ${EVENT_COLORS[event.eventType]}`}
                      >
                        {EVENT_LABELS[event.eventType]}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="text-xs text-muted-foreground"
                      >
                        {event.heirRole} Heir
                      </Badge>
                    </div>
                    <p className="font-semibold text-sm text-foreground">
                      {event.heirName}
                    </p>
                    {event.notes && (
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        {event.notes}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <Clock className="h-2.5 w-2.5" />
                      {formatTsFull(event.timestamp)}
                      <span className="mx-1">·</span>
                      <span className="font-mono">
                        {event.adminPrincipal.slice(0, 10)}…
                      </span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Back button */}
        <div className="pt-2">
          <Link to="/donor/waqfs">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5"
              data-ocid="back-to-waqfs-btn"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to My Waqfs
            </Button>
          </Link>
        </div>
      </div>

      {/* Primary Heir Edit Modal */}
      <HeirEditModal
        label="Primary Heir"
        initial={rules?.primaryHeir ?? null}
        open={editingPrimary}
        onSave={savePrimary}
        onClose={() => setEditingPrimary(false)}
        isSaving={setRules.isPending}
      />

      {/* Backup Heir Edit Modal */}
      <HeirEditModal
        label="Backup Heir"
        initial={rules?.backupHeir ?? null}
        open={editingBackup}
        onSave={saveBackup}
        onClose={() => setEditingBackup(false)}
        isSaving={setRules.isPending}
      />
    </Layout>
  );
}
