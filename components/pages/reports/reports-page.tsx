import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/empty-state";

export function ReportsPage() {
  return (
    <div className="container mx-auto space-y-8 p-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Weekly summaries, behaviour trends and progress against targets.
        </p>
      </div>

      <Tabs defaultValue="summary" className="space-y-6">
        <TabsList>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="behavior">Behavior Analysis</TabsTrigger>
          <TabsTrigger value="progress">Progress Report</TabsTrigger>
        </TabsList>

        <TabsContent value="summary">
          <Card className="p-6">
            <h2 className="text-lg font-semibold">No weekly summary</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              This table lists each week&apos;s achievement by development area
              with the date it was logged. No entries exist yet.
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="behavior">
          <EmptyState
            title="No behaviour data to analyse"
            body="A line chart of positive behaviours, challenging behaviours and interventions by week goes here. Nothing has been logged."
          />
        </TabsContent>

        <TabsContent value="progress">
          <EmptyState
            title="No progress to report"
            body="Current scores, previous scores and targets per development area go here. No assessment has been recorded."
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
