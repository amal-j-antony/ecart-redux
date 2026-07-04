import React from 'react'
import { Link } from 'react-router-dom'


function PageNotFound() {
  return (
    <div className='d-flex justify-content-center align-items-center vh-100'>
      <div className='d-flex flex-column align-items-center'>
        <h1 className='fs-1'>404</h1>
        <p>Not Found</p>
        <p>The page you are looking for is not available</p>
        <Link to={"/"} className='btn btn-primary'>Back to Home</Link>
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Domestic_goose.png/500px-Domestic_goose.png?_=20230807152915" alt="" />
      </div>
    </div>
  )
}

export default PageNotFound