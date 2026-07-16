export async function GET() {
  return Response.json(
    { error: "Unauthorized" },
    { status: 401 }
  );
}