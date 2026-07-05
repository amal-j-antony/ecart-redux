import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FaShoppingCart } from "react-icons/fa";
import { getAllProducts } from '../redux/slices/productSlice';
import { Link } from 'react-router-dom';


function Home() {

  const dispatch = useDispatch()
  const { loading, allProducts, error } = useSelector((state) => state.productsReducer)
  console.log(loading, allProducts, error);


  useEffect(() => {
    dispatch(getAllProducts())
  }, [])

  return (
    <>
      <Header />
      {
        loading
          ?
          <h1 className='text-center my-5 text-primary'>Loading</h1>
          :
          <div className='container'>
            <div className="row p-4">
              {
                allProducts.map((item, index) => (
                  <div key={item.id} className="col-12 col-lg-3 py-4">
                    <Card style={{ width: '100%',
                      height: '100%'
                     }}>
                      <Card.Img variant="top" src={item.thumbnail} className='img-fluid' style={{
                        maxHeight: "20rem"
                      }}  />
                      <Card.Body className='d-flex flex-column justify-content-center align-items-center'>
                        <Card.Title>{item.title}</Card.Title>
                        <Link to={`/view/${item.id}`} variant="primary" className='btn btn-outline-success' >View Product </Link>
  
                      </Card.Body>
                    </Card>
                  </div>
                ))
              }
              
            </div>
          </div>
      }
      <Footer />


    </>
  )
}

export default Home