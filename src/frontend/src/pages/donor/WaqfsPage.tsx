import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { BookOpen, PlusCircle, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Layout } from "../../components/Layout";
import { WaqfCard } from "../../components/donor/WaqfCard";
import { WaqfDetailModal } from "../../components/donor/WaqfDetailModal";
import { useAllCauses } from "../../hooks/useCauses";
import { useMyWaqfs } from "../../hooks/useWaqfs";
import {
  generateSampleCauses,
  generateSampleWaqfs,
} from "../../lib/sampleData";
import { type Cause, type Waqf, WaqfStatus } from "../../types";

const STATUS_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: WaqfStatus.Draft, label: "Draft" },
  { value: WaqfStatus.PendingApproval, label: "Pending Approval" },
  { value: WaqfStatus.Active, label: "Active" },
  { value: WaqfStatus.Closed, label: "Closed" },
];

export default function WaqfsPage() {
  const { data: waqfsData, isLoading } = useMyWaqfs();
  const { data: causesData } = useAllCauses();

  const [selectedWaqf, setSelectedWaqf] = useState<Waqf | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const waqfs =
    waqfsData && waqfsData.length > 0 ? waqfsData : generateSampleWaqfs();
  const causes: Cause[] =
    causesData && causesData.length > 0 ? causesData : generateSampleCauses();

  const filtered = waqfs.filter((w) => {
    const matchesSearch =
      !search ||
      w.name.toLowerCase().includes(search.toLowerCase()) ||
      w.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || w.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function openDetail(waqf: Waqf) {
    setSelectedWaqf(waqf);
    setModalOpen(true);
  }

  return (
    <Layout
      title="My Waqfs"
      subtitle={`${waqfs.length} waqf${waqfs.length !== 1 ? "s" : ""} in your portfolio`}
      actions={
        <Link to="/donor/waqfs/create">
          <Button size="sm" className="gap-1.5" data-ocid="create-waqf-btn">
            <PlusCircle className="h-4 w-4" />
            New Waqf
          </Button>
        </Link>
      }
    >
      <div className="p-6 space-y-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search waqfs…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-ocid="waqf-search-input"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger
              className="w-full sm:w-48"
              data-ocid="waqf-status-filter"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-48 rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 py-20 text-center"
            data-ocid="empty-waqfs-state"
          >
            <BookOpen className="h-10 w-10 text-muted-foreground/40 mb-3" />
            <p className="text-base font-semibold text-foreground">
              {search || statusFilter !== "all"
                ? "No waqfs match your filters"
                : "No waqfs yet"}
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">
              {search || statusFilter !== "all"
                ? "Try adjusting your search or filter criteria."
                : "Create your first waqf to begin your journey of perpetual charity."}
            </p>
            {!search && statusFilter === "all" && (
              <Link to="/donor/waqfs/create">
                <Button className="mt-4 gap-2" data-ocid="empty-create-btn">
                  <PlusCircle className="h-4 w-4" />
                  Create your first waqf
                </Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((waqf, i) => (
              <motion.div
                key={waqf.id.toString()}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <WaqfCard waqf={waqf} onClick={openDetail} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <WaqfDetailModal
        waqf={selectedWaqf}
        causes={causes}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </Layout>
  );
}
