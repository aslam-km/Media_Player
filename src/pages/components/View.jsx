import React, { useState,useEffect } from 'react'
import { Col, Row } from 'react-bootstrap'
import Videocard from '../Videocard'
import { addVideoAPI, getVideoAPI, updateCategoryAPI } from '../../Services/allApi'


function View({addVideoResponse , deleteVideoResponseCat ,setUpdateCatResponse}) {

  const [allVideos,setAllVideos]=useState([])
  const [deleteVideoResponse,setDeleteVideoResponse]=useState([])

  useEffect(() => {
    getAllVideos()
  }, [addVideoResponse,deleteVideoResponse,deleteVideoResponseCat])

  const getAllVideos=async()=>{
    try{
      const result=await getVideoAPI()
      console.log(result);
      setAllVideos(result.data)
      
    }
    catch(err){
      console.log(err);
      
    }
  }
  const videoDropped=async(e)=>{
    console.log("video dropped");
    const data=JSON.parse(e.dataTransfer.getData("data"))
    //console.log(data);

    const {categoryDetails,videoDetails}=data

    try {
      const result=await addVideoAPI(videoDetails)
      if(result.status>=200 && result.status<300){
        getAllVideos()
        categoryDetails.videos=categoryDetails.videos.filter(video=>video.id!=videoDetails.id)
        const result1=await updateCategoryAPI(categoryDetails.id,categoryDetails)
        if(result1.status>=200 && result1.status<300){
          setUpdateCatResponse(result1)
        }
      }
    }
    catch (err) {
      console.log(err);
      
    }
    
    
  }
  

  return (
    <>
      <Row onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>videoDropped(e)}>
        {
        allVideos.length > 0?
        allVideos.map((video)=>(

        
        <Col lg={4} md={6} sm={12}>
          <Videocard displayData={video} setDeleteVideoResponse={setDeleteVideoResponse}/>
        </Col>
        )
        )
      
      :
      <div className='fw-bold mt-3 text-primary'>No Video Added Yet</div>

        }

      </Row>
    </>
  )
}

export default View