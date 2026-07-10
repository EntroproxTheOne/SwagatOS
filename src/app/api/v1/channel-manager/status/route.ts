import { jsonOk } from "@/lib/api";

export async function GET() {
  return jsonOk({
    status: "coming_soon",
    module: "Swagat Setu",
    message: "OTA and channel manager sync will connect here.",
  });
}
