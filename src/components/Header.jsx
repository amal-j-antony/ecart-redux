import React from 'react'
import { FaRegHeart } from 'react-icons/fa';
import { IoCartSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { getAllProducts, searchProduct } from '../redux/slices/productSlice';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function Header() {
    const wishlistItems = useSelector((state) => state.wishlistReducer)
    const cartItems = useSelector((state) => state.cartReducer)
    const dispatch = useDispatch()
    return (
        <>
            <Navbar expand="lg" className="bg-success py-3">
                <Container fluid>
                    <Link to={"/"} className="d-flex align-items-center ms-5 text-decoration-none">
                        <IoCartSharp className='text-white fs-1 fw-bolder me-2' />
                        <span className='text-white fs-1 fw-bolder'>E-Kart</span>
                    </Link>
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav
                            className="ms-auto my-2 my-lg-0"
                            style={{ maxHeight: '100px' }}
                            navbarScroll
                        >
                            <Link to={"/"} style={{
                                textDecoration: "none",
                                color: "white"
                            }}
                                className='px-2 fs-3'
                            >Home</Link>


                        </Nav>
                        <Form className="d-flex flex-wrap gap-3">
                            <div className='position-relative'>

                                <input onChange={(e) => {
                                    e.target.value == '' ? dispatch(getAllProducts()) : dispatch(searchProduct(e.target.value))
                                }} type="text" placeholder='Search Products...' className='fs-3 px-5 h-100 form-control' />
                            </div>
                            <Link to={"/wishlist"} className='btn btn-outline-light d-flex align-items-center gap-2 fs-4'> <FaRegHeart className='text-danger' /> wishlist <span className='bg-white text-dark rounded  px-2'>{wishlistItems.length}</span> </Link>
                            <Link to={"/cart"} className='btn btn-outline-light d-flex gap-2 align-items-center fs-4 '> <IoCartSharp className='text-warning' /> Cart <span className='bg-white text-dark rounded  px-2' >{cartItems.length}</span> </Link>
                        </Form>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            {/* <div className="bg-success d-flex justify-content-between py-4">
                <Link to={"/"} className="d-flex align-items-center ms-5 text-decoration-none">
                    <IoCartSharp className='text-white fs-1 fw-bolder me-2' />
                    <span className='text-white fs-1 fw-bolder'>E-Kart</span>
                </Link>
                <div className="d-flex justify-content-evenly gap-3 pe-5">
                    <div className='position-relative'>

                        <input onChange={(e) => {
                            e.target.value == '' ? dispatch(getAllProducts()) : dispatch(searchProduct(e.target.value))
                        }} type="text" placeholder='Search Products...' className='fs-3 px-5 h-100 form-control' />
                    </div>
                    <Link to={"/wishlist"} className='btn btn-outline-light fs-3'> <FaRegHeart className='text-danger' /> wishlist <span className='bg-white text-dark rounded  px-2'>{wishlistItems.length}</span> </Link>
                    <Link to={"/cart"} className='btn btn-outline-light fs-3'> <IoCartSharp className='text-warning' /> Cart <span className='bg-white text-dark rounded  px-2' >{cartItems.length}</span> </Link>
                </div>

            </div> */}

        </>
    )
}

export default Header