export async function POST(request: Request) {
  const body = await request.json();

  const token = request.headers.get("suresteps.session.token");

  const response = await fetch("https://dev.stedi.me/rapidsteptest", {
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