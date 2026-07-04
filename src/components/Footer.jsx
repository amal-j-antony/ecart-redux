import React from 'react'
import { Link } from 'react-router-dom'
import { IoLogoTwitter } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div className='d-flex justify-content-center align-items-center bg-success w-100 py-3'>
      <div className="container w-100">
        <div className="row w-100">
          <div className="col-5 d-flex justify-between text-white gap-5">
            <div className="d-flex flex-column w-50">
              <h2>E-Kart</h2>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut, impedit amet ratione vitae aperiam illum a officiis. Placeat quibusdam veniam a </p>
            </div>
            <div className=" d-flex flex-column">
              <h2>Quick Links</h2>
              <Link className='text-decoration-none text-white' >Home Page</Link>
              <Link className='text-decoration-none text-white' >Wishlist page </Link>
              <Link className='text-decoration-none text-white' >Cart page</Link>
            </div>

          </div>
          <div className='col-1'></div>
          <div className="col-3 d-flex flex-column text-white " >
            <h2>Guides</h2>
            <Link className='text-decoration-none text-white' >React</Link>
            <Link className='text-decoration-none text-white' >React Bootstrap</Link>
            <Link className='text-decoration-none text-white' >React Router</Link>
          </div>
          <div className='col-3 text-white d-flex flex-column gap-2'>
            <h2>Contact Us</h2>
            <span>Email: lorem@ipsum</span>
            <div className="d-flex gap-2">
              <IoLogoTwitter/>
              <FaFacebook/>
              <FaInstagram/>
              <FaLinkedin/>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer