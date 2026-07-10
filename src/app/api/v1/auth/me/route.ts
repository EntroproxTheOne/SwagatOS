import { jsonOk, jsonError } from "@/lib/api";
import { getDefaultHotel } from "@/lib/db";

export async function GET() {
  try {
    const hotel = await getDefaultHotel();
    return jsonOk({
      id: "admin",
      name: hotel.users[0]?.name ?? "Arjun Singh",
      email: hotel.users[0]?.email ?? "arjun@sunrisepalace.com",
      role: hotel.users[0]?.role ?? "Admin",
      hotelId: hotel.id,
      hotelName: hotel.name,
    });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Auth failed", 500);
  }
}
