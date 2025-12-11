"use client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function Page() {
  const [revs, setRev] = useState([]);
  const [newRev, setNewRev] = useState({
    filmName: "",
    text: "",
    rating: ""
  });
  const [editId, setEditId] = useState(null);

  const router = useRouter();

  useEffect(() => {
    fetch("/api/reviews")
      .then((res) => res.json())
      .then((data) => setRev(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const handlePost = () => {
    if (!newRev.filmName || !newRev.text) {
      return alert("Film name and review text are required!");
    }

    fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        filmName: newRev.filmName,
        text: newRev.text,
        rating: newRev.rating ? Number(newRev.rating) : 0
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setRev(data);
        resetForm();
      })
      .catch((err) => console.error("Post error:", err));
  };

  const handleDelete = (revId) => {
    fetch(`/api/reviews/${revId}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((data) => setRev(data))
      .catch((err) => console.error("Delete error:", err));
  };

  const startEdit = (review) => {
    setNewRev({
      filmName: review.filmName,
      text: review.text,
      rating: review.rating
    });

    setEditId(review.id);
  };

  const handleUpdate = () => {
    fetch(`/api/reviews/${editId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRev),
    })
      .then((res) => res.json())
      .then((data) => {
        setRev(data);
        resetForm();
      })
      .catch((err) => console.error("Patch error:", err));
  };

  const resetForm = () => {
    setNewRev({ filmName: "", text: "", rating: "" });
    setEditId(null);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center"> Add Review</h2>

      <div className="card mb-4 shadow-sm p-3">
        <div className="row g-2">
          <div className="col-12 col-md-4">
            <input
              value={newRev.filmName ?? ""}
              onChange={(e) => setNewRev({ ...newRev, filmName: e.target.value })}
              className="form-control"
              placeholder="Film Name..."
            />
          </div>
          <div className="col-12 col-md-4">
            <input
              value={newRev.text ?? ""}
              onChange={(e) => setNewRev({ ...newRev, text: e.target.value })}
              className="form-control"
              placeholder="Write a new review..."
            />
          </div>
          <div className="col-12 col-md-2">
            <input
              type="number"
              value={newRev.rating ?? ""}
              onChange={(e) => setNewRev({ ...newRev, rating: e.target.value })}
              className="form-control"
              placeholder="Rating..."
              min={1}
              max={5}
            />
          </div>
          <div className="col-12 col-md-2 d-flex flex-wrap gap-2">
            {editId ? (
              <button className="btn btn-warning w-100" onClick={handleUpdate}>
                Update
              </button>
            ) : (
              <button className="btn btn-success w-100" onClick={handlePost}>
                Add
              </button>
            )}
            {editId && (
              <button className="btn btn-secondary w-100" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>

        <h2 className="mb-4 text-center">Reviews</h2>
      <hr />
      <div className="row g-3">
        {revs.map((r) => (
          <div key={r.id} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow-sm p-3">
              <h4 className="text-dark">Film: {r.filmName}</h4>
              <h5>Review: {r.text}</h5>
              <h6>Rating: {r.rating} / 5</h6>
              <div className="mt-3 d-flex flex-wrap gap-2">
                <button
                  onClick={() => router.push(`/reviews/${r.id}`)}
                  className="btn btn-primary btn-sm"
                >
                  Show Details
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(r.id)}
                >
                  Delete
                </button>
                <button
                  className="btn btn-info btn-sm"
                  onClick={() => startEdit(r)}
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

  );
}
