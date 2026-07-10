import { jsonOk, jsonError } from "@/lib/api";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) return jsonError("Unauthorized", 401);

    return jsonOk({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      hotelId: user.hotelId,
      hotelName: user.hotel?.name ?? null,
    });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Auth failed", 500);
  }
}
