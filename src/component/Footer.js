import { faFacebookF, faFacebookSquare, faInstagram, faSoundcloud, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-dark text-light mb-auto pt-5 pb-3 mt-5">
      <div className="container">
        <p className="text-center small mb-0">
          © 2025 MyWebsite. All rights reserved.
        </p>
              <ul className=" d-flex justify-content-center list-unstyled mb-2 fw-bold mb-lg-0">
                <li className="nav-item p-3">
                  <Link className="nav-link active " aria-current="page" href="#"><FontAwesomeIcon icon={faFacebookSquare} /></Link>
                </li>
                <li className="nav-item  p-3">
                  <Link className="nav-link" href="#"><FontAwesomeIcon icon={faInstagram} /></Link>
                </li>
                 <li className="nav-item p-3">
                  <Link className="nav-link" href="#"><FontAwesomeIcon icon={faTwitter} /></Link>
                </li>
                 <li className="nav-item  p-3">
                  <Link className="nav-link" href="#"><FontAwesomeIcon icon={faYoutube} /></Link>
                </li>
                <li className="nav-item  p-3">
                  <Link className="nav-link" href="#"><FontAwesomeIcon icon={faSoundcloud} /></Link>
                </li>
              </ul>
      </div>
    </footer>
  )
}
