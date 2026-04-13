import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollText, Search, X } from "lucide-react";
import { useState } from "react";
import { Layout } from "../../components/Layout";
import { AuditLogTable } from "../../components/admin/AuditLogTable";
import { useAuditLog } from "../../hooks/useAuditLog";
import { generateSampleAuditEntries } from "../../lib/sampleData";
import { ActionType, EntityType } from "../../types";
import type { AuditEntry } from "../../types";

type EntityFilter = "All" | EntityType;
type ActionFilter = "All" | ActionType;

export default function AdminAuditPage() {
  const { data: liveAudit } = useAuditLog();
  const allEntries: AuditEntry[] = liveAudit?.length
    ? liveAudit
    : generateSampleAuditEntries();

  const [entityFilter, setEntityFilter] = useState<EntityFilter>("All");
  const [actionFilter, setActionFilter] = useState<ActionFilter>("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [search, setSearch] = useState("");

  function clearFilters() {
    setEntityFilter("All");
    setActionFilter("All");
    setDateFrom("");
    setDateTo("");
    setSearch("");
  }

  const filtered = allEntries.filter((e: AuditEntry) => {
    if (entityFilter !== "All" && e.entityType !== entityFilter) return false;
    if (actionFilter !== "All" && e.action !== actionFilter) return false;
    if (dateFrom) {
      const from = new Date(dateFrom).getTime();
      if (Number(e.timestamp / BigInt(1_000_000)) < from) return false;
    }
    if (dateTo) {
      const to = new Date(dateTo).getTime() + 86_400_000;
      if (Number(e.timestamp / BigInt(1_000_000)) > to) return false;
    }
    if (search) {
      const q = search.toLowerCase();
      if (
        !e.entityName.toLowerCase().includes(q) &&
        !e.notes.toLowerCase().includes(q) &&
        !e.actorRole.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });

  const hasFilters =
    entityFilter !== "All" ||
    actionFilter !== "All" ||
    dateFrom ||
    dateTo ||
    search;

  return (
    <Layout
      title="Audit Log"
      subtitle="Immutable on-chain record of all governance actions"
    >
      <div className="p-6 space-y-4">
        {/* Filters */}
        <Card className="card-elevated" data-ocid="audit-filters">
          <CardContent className="pt-4 pb-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                  Entity Type
                </Label>
                <Select
                  value={entityFilter}
                  onValueChange={(v) => setEntityFilter(v as EntityFilter)}
                >
                  <SelectTrigger
                    className="h-8 text-sm"
                    data-ocid="audit-entity-filter"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    {Object.values(EntityType).map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                  Action
                </Label>
                <Select
                  value={actionFilter}
                  onValueChange={(v) => setActionFilter(v as ActionFilter)}
                >
                  <SelectTrigger
                    className="h-8 text-sm"
                    data-ocid="audit-action-filter"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All</SelectItem>
                    {Object.values(ActionType).map((a) => (
                      <SelectItem key={a} value={a}>
                        {a}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                  From Date
                </Label>
                <Input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="h-8 text-sm"
                  data-ocid="audit-date-from"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground uppercase tracking-wide">
                  To Date
                </Label>
                <Input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="h-8 text-sm"
                  data-ocid="audit-date-to"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 mt-3">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                <Input
                  placeholder="Search by entity, actor, or notes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 h-8 text-sm"
                  data-ocid="audit-search"
                />
              </div>
              {hasFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="h-8 text-xs"
                  data-ocid="audit-clear-filters"
                >
                  <X className="h-3.5 w-3.5 mr-1" />
                  Clear
                </Button>
              )}
              <span className="text-xs text-muted-foreground shrink-0">
                {filtered.length} of {allEntries.length} entries
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Audit table */}
        <Card className="card-elevated overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="text-heading text-base flex items-center gap-2">
              <ScrollText className="h-4 w-4 text-primary" />
              Governance Audit Trail
              <span className="text-xs text-muted-foreground font-normal ml-1">
                ({allEntries.length} total · immutable on-chain)
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <AuditLogTable entries={filtered} />
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
