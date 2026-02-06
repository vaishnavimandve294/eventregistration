export async function POST(request) {
  try {
    const body = await request.json();

    console.log("New Registration:", body);

    return new Response(
      JSON.stringify({
        message: "Registration Successful 🎉",
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        message: "Something went wrong ❌",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

