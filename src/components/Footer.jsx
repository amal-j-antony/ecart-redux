import React from 'react'
import { Link } from 'react-router-dom'
import { IoLogoTwitter } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div className='d-flex justify-content-center align-items-center bg-success  py-3'>
      <div className="container">
        <div className="row ">
          <div className="col-12 col-lg-3 d-flex flex-wrap text-white gap-5">
            <div className="d-flex flex-column">
              <h2>E-Kart</h2>
              <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut, impedit amet ratione vitae aperiam illum a officiis. Placeat quibusdam veniam a </p>
            </div>
            

          </div>
          <div className="col-lg-3 d-flex flex-column  text-white">
              <h2>Quick Links</h2>
              <Link className='text-decoration-none text-white' >Home Page</Link>
              <Link className='text-decoration-none text-white' >Wishlist page </Link>
              <Link className='text-decoration-none text-white' >Cart page</Link>
            </div>
          <div className="col-lg-3 d-flex flex-column text-white " >
            <h2 className=''>Guides</h2>
            <Link className='text-decoration-none text-white' >React</Link>
            <Link className='text-decoration-none text-white' >React Bootstrap</Link>
            <Link className='text-decoration-none text-white' >React Router</Link>
          </div>
          <div className='col-lg-3 text-white d-flex flex-column gap-2'>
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