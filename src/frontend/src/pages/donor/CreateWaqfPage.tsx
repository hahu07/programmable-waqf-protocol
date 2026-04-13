import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Layout } from "../../components/Layout";
import { CreateWaqfWizard } from "../../components/donor/CreateWaqfWizard";

export default function CreateWaqfPage() {
  const navigate = useNavigate();

  function handleSuccess() {
    navigate({ to: "/donor/waqfs" });
  }

  function handleCancel() {
    navigate({ to: "/donor/waqfs" });
  }

  return (
    <Layout
      title="Create Waqf"
      subtitle="Establish a Shariah-compliant programmable endowment"
    >
      <div className="p-6 max-w-3xl mx-auto">
        {/* Geometric ornament header */}
        <div className="mb-6 rounded-xl overflow-hidden border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5 relative">
          <div className="px-6 pt-5 pb-4 relative z-10">
            <h2 className="text-heading text-xl font-bold text-foreground">
              Waqf Creation Wizard
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Guide yourself through four simple steps to establish your
              perpetual waqf. Once payment is confirmed, your waqf is{" "}
              <span className="font-semibold text-primary">
                immediately Active
              </span>{" "}
              and ready for yield generation — no waiting period required.
            </p>
          </div>
          {/* Right corner pattern */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            aria-hidden="true"
            style={{
              backgroundImage: `url('/assets/images/geometric-pattern.png')`,
              backgroundSize: "cover",
            }}
          />
        </div>

        <Card className="card-elevated" data-ocid="create-waqf-wizard">
          <CardHeader className="pb-2" />
          <CardContent>
            <CreateWaqfWizard
              onSuccess={handleSuccess}
              onCancel={handleCancel}
            />
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
