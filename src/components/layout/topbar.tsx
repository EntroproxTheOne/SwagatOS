"use client";

import { useRouter } from "next/navigation";
import { Search, Bell, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/client-api";

export function Topbar({
  hotelName = "Hotel Sunrise Palace",
  userName = "Arjun Singh",
  role = "Admin",
}: {
  hotelName?: string;
  userName?: string;
  role?: string;
}) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await api("/auth/logout", { method: "POST" });
    } catch {
      // still redirect even if request fails
    }
    router.push("/login");
    router.refresh();
  };

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-[#e0d7c6] bg-[#fffdf8] px-6">
      <div className="relative max-w-md flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          placeholder="Search bookings, guests, payments..."
          className="h-10 w-full rounded-md border border-[#d8d0c5] bg-white pl-10 pr-12 text-sm outline-none transition placeholder:text-[#8b928f] focus:border-primary focus:ring-2 focus:ring-[#94d3c1]/50"
        />
        <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-[#d8d0c5] bg-[#f3ede4] px-1.5 py-0.5 text-[10px] text-muted">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <select className="h-10 max-w-52 rounded-md border border-[#d8d0c5] bg-white px-3 text-sm font-semibold text-[#00342b] outline-none focus:border-primary">
          <option>{hotelName}</option>
        </select>
        <button className="relative rounded-md border border-[#d8d0c5] bg-white p-2 text-[#00342b] hover:bg-[#f3ede4]" aria-label="Notifications">
          <Bell className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] text-white">
            3
          </span>
        </button>
        <div className="flex items-center gap-2 pl-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00342b] text-sm font-semibold text-white ring-2 ring-[#afefdd]">
            {userName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-[#00342b]">{userName}</div>
            <div className="text-xs text-muted">{role}</div>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5 text-muted">
          <LogOut className="h-4 w-4" />
          Log out
        </Button>
      </div>
    </header>
  );
}
