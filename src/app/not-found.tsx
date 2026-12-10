import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center p-8 text-center">
      <p className="font-mono text-7xl font-semibold tracking-tighter text-muted-foreground/50">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">This screen isn&apos;t in the app.</h1>
      <p className="mt-2 max-w-md text-balance text-muted-foreground">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Button asChild variant="outline" className="mt-8 gap-2">
        <Link href="/">
          <Home aria-hidden="true" className="size-4" />
          Back to the portfolio
        </Link>
      </Button>
    </div>
  );
}
