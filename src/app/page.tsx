import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { HomePage } from "@/components/marketing/home-page";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth-token";

export default async function Page() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (token && (await verifySessionToken(token))) {
    redirect("/dashboard");
  }

  return <HomePage />;
}
