export async function GET() {
  const API_KEY = process.env.NEXT_PUBLIC_NASA_API_KEY;

  const url = `https://rovers.nebulum.one/api/v1/rovers/curiosity/photos?sol=1004&api_key=${API_KEY}`;

  try {
    const res = await fetch(url);

    console.log("NASA Rover API status:", res.status);

    if (!res.ok) {
      const text = await res.text();
      console.log("NASA Rover API error body:", text);

      return Response.json(
        { error: "Failed to fetch rover photos" },
        { status: 500 },
      );
    }

    const data = await res.json();
    return Response.json(data);
  } catch (err) {
    console.log("SERVER ERROR:", err);
    return Response.json(
      { error: "Server error fetching rover photos" },
      { status: 500 },
    );
  }
}
