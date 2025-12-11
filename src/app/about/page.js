import React from 'react'

export default function page() {
  return (
   <>
  <div className="container py-5 min-vh-100">
    <div className="card shadow-lg rounded-3 p-4 mx-auto" style={{ maxWidth: "800px" }}>
      <div className="card-body">
        <h2 className="card-title text-center mb-4">About Movie Reviews App</h2>
        <p className="card-text fs-5 mb-3">
          This application allows users to <strong>create, read, update, and delete</strong> movie reviews.
        </p>
        <p className="card-text fs-5 mb-3">
          Users can submit reviews for their favorite films, <strong>rate them</strong>, and manage their reviews easily.
        </p>
        <p className="card-text fs-6 text-muted">
          Built with <strong>React</strong> and <strong>Next.js</strong>, this app emphasizes <em>user experience</em>, <em>responsiveness</em>, and modern web design principles.
        </p>
      </div>
    </div>
  </div>
</>


  )
}
