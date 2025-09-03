import React, { useState } from 'react'
import { Button, Card, Modal } from 'react-bootstrap'
import { deleteVideoAPI, saveHistoryAPI } from '../Services/allApi';




function Videocard({displayData , setDeleteVideoResponse}) {
  console.log(displayData);
  
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow =async () =>{
     
    const {caption,youtubeUrl}=displayData
    const localTime=new Date()
    const dataTime=localTime.toLocaleString()
    const history={caption,youtubeUrl,dataTime}
    try{
      const result=await saveHistoryAPI(history)
    }
    catch(err){
      console.log(err);
      

    }




  setShow(true);
  }
  const deleteVideo=async()=>{
    try {
      const result=await deleteVideoAPI(displayData?.id)
      console.log(result)
      if(result.status>=200 && result.status<300 ){
        setDeleteVideoResponse({result})
      }
    } catch (err) {
      console.log(err);
      
    }
  }
  const videoDragStarted=(e,videoDetails)=>{

    console.log(`video ${videoDetails.id}`);

    e.dataTransfer.setData("videoDetails",JSON.stringify(videoDetails))
    

  }

  return (
    <>
      <Card draggable={true} onDragStart={(e)=>videoDragStarted(e,displayData)} style={{ width: '12rem' }}>
        <Card.Img className='w-100' onClick={handleShow} variant="top" src={displayData.imageUrl} />
        <Card.Body>
          <Card.Title  className='w-50 d-flex align-items-center'>{displayData.caption}
            <button onClick={deleteVideo} className='btn'><i className="fa-solid fa-trash text-danger"></i></button>
          </Card.Title>
        </Card.Body>
      </Card>


      <Modal size='lg' show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{displayData.caption}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <iframe className='w-100' width="560" height="315" src={`${displayData.youtubeUrl}?autoplay=1`} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </Modal.Body>
      </Modal>


    </>
  )
}

export default Videocard