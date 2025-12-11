import reviews from "@/data/reviews";



export function GET(req) {
  return new Response(JSON.stringify(reviews), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(req) {
  const newData = await req.json();

  reviews.push({ ...newData, id:reviews.length?reviews[reviews.length-1].id+1:1 });

  return new Response(JSON.stringify(reviews), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
