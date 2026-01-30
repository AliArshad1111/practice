"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HomeClient({ session }) {
  const router = useRouter();

  async function handleSignOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  if (session) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">{session.email}</span>
        <Button variant="outline" onClick={handleSignOut}>
          Sign out
        </Button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <Link
        href="/signin"
        className={cn(
          "inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 py-2",
          buttonVariants.ghost
        )}
      >
        Sign in
      </Link>
      <Link
        href="/signup"
        className={cn(
          "inline-flex items-center justify-center rounded-md text-sm font-medium h-9 px-4 py-2",
          buttonVariants.default
        )}
      >
        Sign up
      </Link>
    </div>
  );
}
