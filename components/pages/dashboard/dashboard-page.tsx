import { EmptyState } from "@/components/empty-state";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DashboardPage() {
  return (
    <div className="container mx-auto space-y-8 p-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Weekly goals, behaviour and development areas for the child you are
          tracking.
        </p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="behavior">Behavior</TabsTrigger>
          <TabsTrigger value="development">Development</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <EmptyState
            title="No data yet"
            body="Goals, behaviour counts and development percentages appear here once entries are logged for a child. There is no data source wired up in this repository, so nothing is shown rather than a sample that looks real."
          />
        </TabsContent>

        <TabsContent value="behavior">
          <EmptyState
            title="No behaviour entries"
            body="A weekly positive-and-challenging behaviour chart goes here. Nothing is logged yet."
          />
        </TabsContent>

        <TabsContent value="development">
          <EmptyState
            title="No development assessments"
            body="Progress across communication, social, motor, self-care and learning goes here. No assessment has been recorded yet."
          />
        </TabsContent>

        <TabsContent value="activities">
          <EmptyState
            title="No activities suggested"
            body="Recommended activities and upcoming sessions go here. Suggestions need progress data to work from, and there is none yet."
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
