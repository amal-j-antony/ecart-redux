import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { Card } from 'react-bootstrap'
import { FaCirclePlus, FaHeartCircleMinus } from 'react-icons/fa6'
import { FaCartPlus } from 'react-icons/fa'
import { removeFromWIshlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'


function Wishlist() {

  const userWishlist = useSelector(state => state.wishlistReducer)
  console.log(userWishlist);

  const dispatch = useDispatch()
  return (
    <>
      <Header />
      <div className='container'>
        <h3 className='text-center fw-bold'>My Wishlist</h3>

        <div className="row container-fluid my-5 ">
          {
            userWishlist?.length > 0
              ?
              userWishlist?.map((item, index) => (
                <div className="col-lg-3">
                  <Card style={{ width: '100%' }}>
                    <Card.Img variant="top" src={item?.thumbnail} style={{
                      height: "20rem"
                    }} />
                    <Card.Body>
                      <Card.Title>{item.title}</Card.Title>
                      <div className="d-flex justify-content-evenly mt-4 mb-2">
                        <FaHeartCircleMinus className='fs-2 text-danger cursor-pointer' onClick={() => dispatch(removeFromWIshlist(item?.id))} />
                        <FaCartPlus className='fs-2 text-success cursor-pointer' onClick={() => {
                          dispatch(removeFromWIshlist(item?.id))
                          dispatch(addToCart(item))
                        }
                        } />
                      </div>
                    </Card.Body>
                  </Card>
                </div>
              ))
              :
              <h3 className='text-center fw-bold'>Your Wishlist is empty....!</h3>
          }
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Wishlist