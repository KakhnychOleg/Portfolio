import { feedResponse } from "@/i18n/feed";

// Files with an extension skip the locale proxy, so each language's feed has its own route.
export function GET() {
  return feedResponse("en");
}
