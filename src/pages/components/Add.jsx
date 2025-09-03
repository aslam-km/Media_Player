import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { addVideoAPI } from '../../Services/allApi';
import { toast } from 'react-toastify';


function Add({setAddVideoResponse}){
  const [videoDetails,setVideoDetails]=useState({caption:" ",imageUrl:" ",youtubeUrl:" "})
  console.log(videoDetails);
  const [isInvalidUrl,setisInvalidUrl]=useState(false)

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const getEmbededUrl=(Url)=>{
    if(Url.includes("v=")){
      const videoId = Url.split("v=")[1].slice(0,11)
      setVideoDetails({...videoDetails,youtubeUrl:`http://www.youtube.com/embed/${videoId}`})
      setisInvalidUrl(false)
    }else{
      setVideoDetails({...videoDetails,youtubeUrl:""})
      setisInvalidUrl(true)
    }
  }

  const handleUpload=async()=>{
    const {caption,imageUrl,youtubeUrl}=videoDetails
    if(caption&& imageUrl&& youtubeUrl){
      //api call
      try
      {
        const resultr=await addVideoAPI(videoDetails)
        console.log(resultr);
        if(resultr.status>=200 && resultr.status<300){
          setAddVideoResponse(resultr)
          toast.success(`${resultr.data.caption}added to your collection`)
          handleClose()
          setVideoDetails({caption:"",imageUrl:"",youtubeUrl:""})
        }
        
      }
      catch(err){
        console.log(err);
        
      }
    }
    else{
      alert("enter the field completely")
    }
  }

  return(
    <>
    <h3 className='text-primary'>Upload New Video <button onClick={handleShow} className='btn btn-danger rounded-circle fw-bold'>+</button></h3>

     <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title className='text-danger fw-bold'>Video Details!!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
         <p>Please Fill The Following Fields</p>
         <div className='border border-primary boder-3 p-3'>
           <FloatingLabel
        controlId="floatingInput"
        label="video caption"
        className="mb-3"
      >
        <Form.Control onChange={(e)=> setVideoDetails({...videoDetails,caption:e.target.value})} type="text" placeholder="video caption" />
      </FloatingLabel>
      <FloatingLabel
        controlId="floatingInput"
        label="image url"
        className="mb-3"
      >
        <Form.Control onChange={(e)=> setVideoDetails({...videoDetails,imageUrl:e.target.value})} type="text" placeholder="image url" />
      </FloatingLabel>
     <FloatingLabel
        controlId="floatingInput"
        label="youtube url"
        className="mb-3"
      >
        <Form.Control onChange={(e)=>getEmbededUrl(e.target.value)} type="text" placeholder="youtube url" />
      </FloatingLabel>
         </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpload}>Upload</Button>
        </Modal.Footer>
      </Modal>
      </>
  )
}

export default Add