import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/empty-state";

export function ProgressPage() {
  return (
    <div className="container mx-auto space-y-8 p-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Progress</h1>
        <p className="text-muted-foreground">
          Milestones, skills and therapy sessions recorded so far.
        </p>
      </div>

      <Tabs defaultValue="milestones" className="space-y-6">
        <TabsList>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="skills">Skills Progress</TabsTrigger>
          <TabsTrigger value="therapy">Therapy Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="milestones">
          <EmptyState
            title="No milestones recorded"
            body="Milestones are grouped by area (communication, social, motor) with the date each was reached. Nothing has been recorded yet."
          />
        </TabsContent>

        <TabsContent value="skills">
          <EmptyState
            title="No skills assessment"
            body="A radar chart compares the current assessment against the previous one. Both need real scores, and no assessment exists yet."
          />
        </TabsContent>

        <TabsContent value="therapy">
          <Card className="p-6">
            <h2 className="text-lg font-semibold">No therapy sessions logged</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Each row will show the therapy type, date, goals and notes for one
              session. No session has been entered.
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
