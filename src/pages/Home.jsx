import React, { useState } from 'react'
import Add from './components/Add'
import { Link } from 'react-router-dom'
import View from './components/View'
import Category from './components/Category'
function Home() {

    const[addVideoResponse,setAddVideoResponse]=useState()
    const[deleteVideoResponseCat,setDeleteVideoResponseCat]=useState()
    const[updateCatResponse,setUpdateCatResponse]=useState()



  return (
    <>
      <div className='container  my-5 d-flex align-items-center justify-content-between'>
        <Add setAddVideoResponse={setAddVideoResponse}/>
        <Link to={'/history'} className='text-decoration-none fw-bold text-danger'>Watch History</Link>
      </div>
      <div className='row mx-5'>
        <div className="col-lg-6">
          <h3 className='text-danger'>All Videos</h3>
          <View addVideoResponse={addVideoResponse} deleteVideoResponseCat={deleteVideoResponseCat} setUpdateCatResponse={setUpdateCatResponse}/>
        </div>
        <div className="col-lg-6">
          <Category setDeleteVideoResponseCat={setDeleteVideoResponseCat} updateCatResponse={updateCatResponse}/>
        </div>
      </div>
    </>
  )
}

export default Home