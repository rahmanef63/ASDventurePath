import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="container mx-auto max-w-2xl p-6">
      <Card className="space-y-4 p-6">
        <h1 className="text-2xl font-bold tracking-tight">ASDventurePath</h1>
        <p className="text-muted-foreground">
          A prototype interface for parents tracking a child&apos;s development.
          The screens exist; the data behind them does not yet.
        </p>
        <p className="text-sm text-muted-foreground">
          Nothing is stored and nobody can sign in. There is no database, no
          account system and no seeded content, so every screen below renders an
          empty state that names what will go there once a data source exists.
        </p>
        <div className="pt-2">
          <Button asChild>
            <Link href="/dashboard">Open the dashboard</Link>
          </Button>
        </div>
      </Card>
    </div>
  );
}
