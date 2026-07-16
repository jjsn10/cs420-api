import { API_BASE_URL } from "@/lib/config";

export async function POST(request: Request) {
  const body = await request.json();

  const token = request.headers.get("suresteps.session.token");

  const response = await fetch(`${API_BASE_URL}/rapidsteptest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "suresteps.session.token": token || "",
    },
    body: JSON.stringify(body),
  });

  return new Response(await response.text(), {
    status: response.status,
  });
}