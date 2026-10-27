import { Card } from "@/components/ui/card";

export function ResourcesPage() {
  return (
    <div className="container mx-auto space-y-8 p-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Resources</h1>
        <p className="text-muted-foreground">
          Reading and reference material for the people using this tracker.
        </p>
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold">No resources yet</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Nothing has been written or linked here. Each item will carry a title,
          a short summary, the development area it belongs to and how long it
          takes to read or watch. There is no content collection in this
          repository to draw them from, so the list stays empty rather than
          filled with sample articles.
        </p>
      </Card>
    </div>
  );
}
