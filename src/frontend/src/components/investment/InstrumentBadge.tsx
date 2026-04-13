import { Badge } from "@/components/ui/badge";
import { InstrumentType } from "../../types";

const INSTRUMENT_CONFIG: Record<
  InstrumentType,
  { label: string; className: string }
> = {
  [InstrumentType.Murabaha]: {
    label: "Murabaha",
    className: "bg-accent/15 text-accent-foreground border-accent/30",
  },
  [InstrumentType.Sukuk]: {
    label: "Sukuk",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  [InstrumentType.Ijara]: {
    label: "Ijara",
    className:
      "bg-chart-3/10 text-foreground border-chart-3/20 bg-sky-100 text-sky-800 border-sky-200",
  },
  [InstrumentType.Musharakah]: {
    label: "Musharakah",
    className: "bg-purple-100 text-purple-800 border-purple-200",
  },
  [InstrumentType.CommodityMurabaha]: {
    label: "Commodity Murabaha",
    className: "bg-orange-100 text-orange-800 border-orange-200",
  },
};

interface InstrumentBadgeProps {
  type: InstrumentType;
  className?: string;
}

export function InstrumentBadge({
  type,
  className = "",
}: InstrumentBadgeProps) {
  const config = INSTRUMENT_CONFIG[type];
  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium whitespace-nowrap ${config.className} ${className}`}
    >
      {config.label}
    </Badge>
  );
}
