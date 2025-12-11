import { Libre_Franklin } from 'next/font/google'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import Link from 'next/link'
import React from 'react'
import { faFacebook, faInstagram, faSoundcloud, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';

export default function NavBar() {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-dark bg-transparent">
  <div className="container-fluid">
    < Link className="navbar-brand" href="/">Noxe</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" href="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" href="/movies">Movies</Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" href="/about">About</Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" href="/contact">Contact</Link>
        </li>
          <li className="nav-item">
          <Link className="nav-link" href="/reviews">Reviews</Link>
        </li>
      </ul>
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" href="#"><FontAwesomeIcon icon={faFacebook} /></Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" href="#"><FontAwesomeIcon icon={faInstagram} /></Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" href="#"><FontAwesomeIcon icon={faTwitter} /></Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" href="#"><FontAwesomeIcon icon={faYoutube} /></Link>
        </li>
         <li className="nav-item">
          <Link className="nav-link" href="#"><FontAwesomeIcon icon={faSoundcloud} /></Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

    </>
  )
}
