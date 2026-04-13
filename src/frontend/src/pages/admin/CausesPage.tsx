import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookOpen, PlusCircle } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "../../components/EmptyState";
import { Layout } from "../../components/Layout";
import { CauseCard } from "../../components/admin/CauseCard";
import { CauseDetailModal } from "../../components/admin/CauseDetailModal";
import { CreateCauseModal } from "../../components/admin/CreateCauseModal";
import { useAllCauses } from "../../hooks/useCauses";
import { generateSampleCauses } from "../../lib/sampleData";
import { type Cause, CauseStatus } from "../../types";

type FilterTab = "All" | CauseStatus;

const TABS: { label: string; value: FilterTab }[] = [
  { label: "All", value: "All" },
  { label: "Draft", value: CauseStatus.Draft },
  { label: "Under Review", value: CauseStatus.UnderReview },
  { label: "Approved", value: CauseStatus.Approved },
  { label: "Rejected", value: CauseStatus.Rejected },
];

export default function AdminCausesPage() {
  const { data: liveCauses } = useAllCauses();
  const causes = liveCauses?.length ? liveCauses : generateSampleCauses();

  const [activeTab, setActiveTab] = useState<FilterTab>("All");
  const [createOpen, setCreateOpen] = useState(false);
  const [selectedCause, setSelectedCause] = useState<Cause | null>(null);

  const filtered =
    activeTab === "All" ? causes : causes.filter((c) => c.status === activeTab);

  const tabCounts = {
    All: causes.length,
    [CauseStatus.Draft]: causes.filter((c) => c.status === CauseStatus.Draft)
      .length,
    [CauseStatus.UnderReview]: causes.filter(
      (c) => c.status === CauseStatus.UnderReview,
    ).length,
    [CauseStatus.Approved]: causes.filter(
      (c) => c.status === CauseStatus.Approved,
    ).length,
    [CauseStatus.Rejected]: causes.filter(
      (c) => c.status === CauseStatus.Rejected,
    ).length,
  } as Record<FilterTab, number>;

  return (
    <Layout
      title="Causes"
      subtitle="Manage Shariah-compliant charitable causes"
      actions={
        <Button
          size="sm"
          onClick={() => setCreateOpen(true)}
          data-ocid="new-cause-btn"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Cause
        </Button>
      }
    >
      <div className="p-6 space-y-5">
        {/* Filter tabs */}
        <div
          className="flex items-center gap-1 overflow-x-auto pb-1"
          data-ocid="cause-filter-tabs"
        >
          {TABS.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              onClick={() => setActiveTab(value)}
              className={cn(
                "flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-smooth",
                activeTab === value
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
              )}
              data-ocid={`cause-tab-${value.toLowerCase().replace(/\s/g, "-")}`}
            >
              {label}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-xs font-semibold",
                  activeTab === value
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-background text-muted-foreground",
                )}
              >
                {tabCounts[value]}
              </span>
            </button>
          ))}
        </div>

        {/* Causes grid */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title={
              activeTab === "All"
                ? "No causes created yet"
                : `No ${activeTab} causes`
            }
            description={
              activeTab === "All"
                ? "Create your first cause to begin allocating Waqf yield."
                : `No causes with status "${activeTab}" found.`
            }
            action={
              activeTab === "All"
                ? { label: "Create Cause", onClick: () => setCreateOpen(true) }
                : undefined
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map((cause) => (
              <CauseCard
                key={cause.id.toString()}
                cause={cause}
                onClick={setSelectedCause}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <CreateCauseModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
      <CauseDetailModal
        cause={selectedCause}
        open={!!selectedCause}
        onClose={() => setSelectedCause(null)}
      />
    </Layout>
  );
}
