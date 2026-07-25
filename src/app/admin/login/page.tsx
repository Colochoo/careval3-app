// The login page. If someone is already signed in, we skip the form and send
// them straight to the dashboard.
import { redirect } from "next/navigation";
import { auth } from "../../../../auth";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await auth();
  if (session?.user?.role === "ADMIN") {
    redirect("/admin");
  }

  return (
    <main className="flex justify-center px-4 py-16">
      <div className="w-full max-w-sm border border-club-earth-light border-t-4 border-t-club-orange bg-white p-8">
        <span className="kicker">Staff Access</span>
        <h1 className="mt-3 text-2xl">Administrator Sign In</h1>
        <p className="mt-1 text-sm text-club-earth">
          University Dirt Bike Society dashboard access.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
