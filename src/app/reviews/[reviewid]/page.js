
"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const { reviewid } = useParams();
  const [myData, setMyData] = useState({});

  useEffect(() => {
    if (reviewid) {
      fetch(`/api/reviews/${reviewid}`)
        .then((res) => res.json())
        .then((data) => setMyData(data))
        .catch((err) => console.error("Error fetching review:", err));
    }
  }, [reviewid]);

  return (
    <div className="container py-5 min-vh-100">
      <h2>Details of Review {reviewid}</h2>
      <h3>Film: {myData.filmName}</h3>
      <p>{myData.text}</p>
      <p>Rating: {myData.rating} / 5</p>
    </div>
  );
}
