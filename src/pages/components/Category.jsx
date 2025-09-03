import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import { toast } from 'react-toastify';
import { addCatogoryAPI, deleteCategoryAPI, deleteVideoAPI, getCategoryAPI, updateCategoryAPI } from '../../Services/allApi';
import Videocard from '../Videocard';
import { Col, Row } from 'react-bootstrap';



function Category({setDeleteVideoResponseCat,updateCatResponse}) {
  const [Category, setCategory] = useState("")

  console.log(Category);
  const [allCategory,setallCategory]=useState([])





  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {

   getCategory()

  }, [updateCatResponse])
  

  const handleCategory = async () => {
    if (Category) {
      // api
      try {
        const result = await addCatogoryAPI({name: Category,videos:[]})
        console.log(result);
        if (result.status >= 200 && result.status < 300) {
          getCategory()
          handleClose()
        }

      } catch (err) {
        console.log(err);

      }

    }
    else {
      toast.warning("Enter the category name")
    }
  }
  const getCategory=async()=>{
    try{
      const result= await getCategoryAPI()
      console.log(result);
     setallCategory(result.data)
      

    }catch(err){
 console.log(err);
 
    }
  }
const deleteCategory=async(catId)=>{

 
  try{
    const result=await deleteCategoryAPI(catId)
    console.log(result);
    if(result.status>=200 && result.status<300){
      getCategory()
    }
    

  }catch(err){
    console.log(err);
    
  }
}

const videoDroped=async(e,categoryDetails)=>{
  console.log(`dropped in category id ${categoryDetails.id}`);
  console.log(categoryDetails);
  
  const videoDetails=JSON.parse(e.dataTransfer.getData("videoDetails"))
  console.log(videoDetails);
  categoryDetails.videos.push(videoDetails)
  try{

    const result=await updateCategoryAPI(categoryDetails.id,categoryDetails)
    if(result.status>=200 && result.status<300){
      getCategory()
      const result1=await deleteVideoAPI(videoDetails.id)
      if(result1.status>=200 && result1.status<300){
        setDeleteVideoResponseCat(result1)
      }
    }

  }catch(err){
    console.log(err);
    
  }
  
}
const ondragStarted=(e,categoryDetails,videoDetails)=>{
  console.log("drag started");

  const data={categoryDetails,videoDetails}

  e.dataTransfer.setData("data",JSON.stringify(data))
  
}
  

  return (
    
    <>


      <div className='ms-4 d-flex align-items-center justify-content-between'>

        <h2 className='text-danger'>Catogories</h2>
        <button onClick={handleShow} className='btn btn-danger rounded-circle fw-bold '>+</button>


      </div>
     {
     allCategory.length>0 ?
      allCategory.map(cat=>(
        <div onDrop={(e)=>videoDroped(e,cat)} onDragOver={(e)=>e.preventDefault()} className=' ms-4 mt-3 border border-4 border-danger rounded p-4 '>
       <div className='d-flex align-items-center justify-content-between'>
          <h3>{cat.name}</h3>
          <button onClick={()=>deleteCategory(cat.id)} className='btn '><i className='fa-solid fa-trash text-danger'></i></button>
       </div>
          
         <div >
            <Row>
              {
                cat.videos.length>0 &&
                cat.videos.map(video=>(
                  <Col draggable={true} onDragStart={(e)=>ondragStarted(e,cat,video)} lg={4} md={6} sm={12}>
                    <Videocard displayData={video}/>
                  </Col>
                ))
              }
            </Row>
         </div>
      </div>
      ))
       
      :
      <div className='text-danger'>No Category Added Yet!</div>
     }

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title className='mt-3 text-danger'>Category Details!!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className='border border-primary boder-3 p-3'>
           <FloatingLabel controlId="floatingInput" label="Category Name" className="mb-3">
              <Form.Control onChange={(e)=>setCategory(e.target.value)} type="text" placeholder="Category Name" />
            </FloatingLabel>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary">
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCategory}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>




    </>
  )


}

export default Category