import { redirect } from "next/navigation";

export default function Home() {
  // redirect root to dashboard. Middleware will handle auth checks.
  redirect("/dashboard");
}
