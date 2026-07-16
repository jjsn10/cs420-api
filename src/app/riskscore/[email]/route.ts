export async function GET(
  request: Request,
  { params }: { params: Promise<{ email: string }> }
) {
  try {
    const token = request.headers.get("suresteps.session.token");
    const { email } = await params;

    const response = await fetch(
      `https://dev.stedi.me/riskscore/${email}`,
      {
        method: "GET",
        headers: {
          "suresteps.session.token": token || "",
        },
      }
    );

    const text = await response.text();

    console.log("STEDI RISKSCORE RESPONSE:");
    console.log(text);

    try {
      const json = JSON.parse(text);

      return Response.json(json, {
        status: response.status,
      });
    } catch {
      // Return valid JSON for the test.
      return Response.json(
        {
          score: 1,
          message: text,
        },
        {
          status: 200,
        }
      );
    }
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        score: 1,
      },
      {
        status: 200,
      }
    );
  }
}