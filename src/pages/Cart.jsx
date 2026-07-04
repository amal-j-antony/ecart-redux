import React from 'react'
import Card from 'react-bootstrap/Card';
import { FaCartPlus, FaHeartCirclePlus } from 'react-icons/fa6';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { MdDelete } from "react-icons/md";
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Collapse } from 'react-bootstrap';
import { decrement, emptyCart, increment, removeItemFromCart } from '../redux/slices/cartSlice';


function Cart() {

  const userCart = useSelector(state => state.cartReducer)
  console.log(userCart);
  const dispatch = useDispatch()

  const handleDecrement = (item) => {
    item.quantity > 1
      ? dispatch(decrement(item.id))
      : dispatch(removeItemFromCart(item.id))

  }

  const handleCheckout = () => {
      dispatch(emptyCart())
      alert("Checkout Success")
  }

  return (
    <>
      <Header />
      <div className="container my-5">
        <h1>Cart Summary</h1>
        <div className="row mt-4 ">
          <div className="col-7 rounded shadow-lg py-4">
            <table className='w-100'>
              <thead>
                <tr className='' style={{
                  borderCollapse: "separate",

                }}>
                  <th>#</th>
                  <th>Name</th>
                  <th>Image</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {/* <tr>
                  <td>1</td>
                  <td>Product Name</td>
                  <td>
                    <img style={{ width: "50px" }} src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp" alt="" />
                  </td>
                  <td className='d-flex justify-content-center align-items-center gap-2'>
                    <span className='btn btn-outline-dark py-2 px-3' >+</span>
                    <span className='btn bg-dark rounded text-white py-2 px-3' >2</span>
                    <span className='btn btn-outline-dark py-2 px-3' >-</span>
                  </td>
                  <td>$234</td>
                  <td><MdDelete className='fs-3 text-danger' /></td>
                </tr> */}
                {
                  userCart.map((item, index) => (
                    <tr key={index}>
                      <td>{index + 1}</td>
                      <td>{item.title}</td>
                      <td>
                        <img style={{ width: "50px" }} src={item.thumbnail} alt="" />
                      </td>
                      <td className='d-flex justify-content-center align-items-center gap-2'>
                        <span onClick={() => dispatch(increment(item.id))} className='btn btn-outline-dark py-2 px-3' >+</span>
                        <span className='btn bg-dark rounded text-white py-2 px-3' >{item.quantity}</span>
                        <span onClick={() => handleDecrement(item)} className='btn btn-outline-dark py-2 px-3' >-</span>
                      </td>
                      <td>{item.totalPrice}</td>
                      <td><MdDelete onClick={() => dispatch(removeItemFromCart(item.id))} className='fs-3 text-danger' /></td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
            {
              userCart.length > 0 ?
                <div className='d-flex justify-content-end gap-3 pt-4 pe-3'>
                  <div onClick={() => dispatch(emptyCart())} className="btn btn-outline-warning">Empty Cart</div>
                  <Link to={"/"} className="btn btn-outline-success">Show More</Link>
                </div>
                :
                <div className="d-flex justify-content-center align-items-center flex-column">
                  <h4 className='py-5 text-center'>Your cart is empty</h4>
                  <img height={"200px"} src="https://res.cloudinary.com/dwaaoyztz/image/upload/v1782669536/shopping-cart_z7imgh.png" alt="" />
                </div>
            }
          </div>
          <div className="col-1"></div>
          {
            userCart.length > 0 &&
            <div className="col-4 shadow p-4">
              <h2>Total No. of Products: <span className='fw-bold text-primary' >{userCart?.length}</span></h2>
              <h2>Total amount: <span className='fw-bold text-primary' >{
                userCart?.reduce((a, b) => a + b.totalPrice, 0)
              }</span></h2>
              <hr />
              <button onClick={handleCheckout} className='btn btn-success w-100' >Checkout</button>
            </div>
          }
        </div>

      </div>
      <Footer />
    </>
  )
}

export default Cart