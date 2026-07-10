export const dynamic = "force-dynamic";

import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { getDefaultHotel } from "@/lib/db";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  let hotelName = "Hotel Sunrise Palace";
  let userName = "Arjun Singh";
  try {
    const hotel = await getDefaultHotel();
    hotelName = hotel.name;
    userName = hotel.users[0]?.name ?? userName;
  } catch {
    // seed may not have run yet
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar hotelName={hotelName} userName={userName} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
