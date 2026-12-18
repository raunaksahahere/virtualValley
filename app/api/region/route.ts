import { currencyForRequest } from "@/lib/region";

export function GET(request: Request) {
  return Response.json(
    { currency: currencyForRequest(request.headers) },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
