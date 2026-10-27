import { Card } from "@/components/ui/card";

export function CommunityPage() {
  return (
    <div className="container mx-auto space-y-8 p-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Community</h1>
        <p className="text-muted-foreground">
          Discussion threads and events shared between parents.
        </p>
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold">No threads yet</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Threads appear here once there is a store to keep them in and someone
          signed in to post. Neither exists in this repository, so there is no
          composer and no feed. Member counts, event listings and group rosters
          are left out for the same reason: there is nothing behind them to
          count.
        </p>
      </Card>
    </div>
  );
}
