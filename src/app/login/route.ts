export async function POST(request: Request) {
  const body = await request.json();

  const response = await fetch("https://dev.stedi.me/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  return new Response(await response.text(), {
    status: response.status,
  });
}