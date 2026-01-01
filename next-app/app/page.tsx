/* eslint-disable @typescript-eslint/no-unused-vars */
import { ComponentExample } from "@/components/component-example";
import Link from "next/link";

export default function Page() {
  return (
    <main>
      <nav className="mt-2 flex gap-5 justify-center">
        <Link href="/dashboard">Dashboard</Link>

        <Link href="/settings">Settings</Link>
        <Link href="/auth/login">Login</Link>
        <Link href="/mylogs">My Logs</Link>

        <Link href="/auth/signup">Sign up</Link>
      </nav>
      <h1>Workout tracker</h1>
    </main>
  );
}
