export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { getSessionUser } from "@/lib/auth";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const hotelName = user.hotel?.name ?? "Hotel";
  const userName = user.name;
  const role = user.role;

  return (
    <div className="app-shell flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar hotelName={hotelName} userName={userName} role={role} />
        <main className="flex-1 overflow-y-auto bg-[#fff9f0] p-5 lg:p-7">{children}</main>
      </div>
    </div>
  );
}
