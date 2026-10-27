import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container mx-auto max-w-xl p-6">
      <h1 className="text-2xl font-bold tracking-tight">No page at this address</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        The route does not exist. The screens that do are dashboard, progress,
        reports, community and resources.
      </p>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Open the dashboard
      </Link>
    </div>
  );
}
