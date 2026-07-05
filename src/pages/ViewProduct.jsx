import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { FaRegStar } from 'react-icons/fa6'
import { addToWishlist } from '../redux/slices/wishlistSlice'
import { addToCart } from '../redux/slices/cartSlice'


function ViewProduct() {

    const dispatch = useDispatch()
    const [productData, setProductData] = useState({})
    const { id } = useParams()
    console.log(id);
    console.log(productData);

    const userWishlist = useSelector(state => state.wishlistReducer)
    console.log(userWishlist);

    
    

    // const product = allProducts?.find(item => item.id ==  id )

    useEffect(() => {
        const allProuducts = JSON.parse(sessionStorage.getItem("addProducts"))
        setProductData(allProuducts.find((item) => item.id == id))
    }, [])

    const handleWishlistAdd = (  ) => {
        // userWishlist.find((item) => item.id == id)
        // ?
        // alert("Item already in wishlist")
        // :
        // userWishlist

        const existingProduct = userWishlist.find ((item) => item.id == productData.id)
        existingProduct ?
        alert("item already in wishlist")
        :
        dispatch(addToWishlist(productData))
    }

    // setProductData(allProducts?.filter(item => item.id == productId))

    return (
        <>
            <Header />
            <div className="container-fluid">
                <div className="row gap-5">
                    <div className="col-12 col-lg-5 d-flex justify-content-center align-items-center flex-column p-4 border my-5  ">
                        <img src={productData.thumbnail}  className='img-fluid' alt="" />
                        <div className="d-flex gap-4 py-4">
                            <button onClick={handleWishlistAdd} className='btn btn-outline-danger'>Add to Wishlist</button>
                            <button onClick={()=> {dispatch(addToCart(productData))
                                alert("Produce added to cart")
                            }} className='btn btn-outline-success'>Add to Cart</button>
                        </div>
                    </div>

                    <div className="col-12 col-lg-6 pt-3 mt-5 p-4 shadow">
                        <h1><b>{productData.title}</b></h1>
                        <h3>${productData.price}</h3>
                        <h4><b>Brand</b> : {productData.brand}</h4>
                        <h4><b>Category :</b> {productData.category}</h4>
                        <h4>Description : {productData.description}</h4>
                        <hr className='my-5' />
                        <h1>Client reviews</h1>
                        <div className="rounded border  p-3 mt-3 ">
                            {
                                productData?.reviews?.map((item, index) => (
                                    <div key={index}>
                                        <p><b>{item.reviewerName}:</b> {item?.comment}</p>
                                        <p><b>Rating:</b> {item.rating} <FaRegStar className='text-warning' /></p>
                                    </div>


                                ))
                            }
                        </div>

                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ViewProduct