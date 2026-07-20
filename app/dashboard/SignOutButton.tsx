"use client";

import { signOut } from "@/app/login/actions";

export function SignOutButton() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="text-sm text-muted transition-colors hover:text-foreground"
      >
        Log out
      </button>
    </form>
  );
}
