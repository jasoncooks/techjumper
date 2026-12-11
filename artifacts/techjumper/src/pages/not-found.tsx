import { Link } from 'wouter';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-foreground">
      <h1 className="font-normal">Page not found</h1>
      <Link href="/" className="text-foreground underline">
        Back to home
      </Link>
    </main>
  );
}
