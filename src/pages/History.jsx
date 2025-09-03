import React, { useEffect, useState } from 'react'
import { generatePath, Link } from 'react-router-dom'
import { deleteHistoryAPI, getHistoryAPI } from '../Services/allApi'

function History() {
  const [history,setHistory]=useState([])
  console.log(history);
  

  useEffect(() => {
    getHistory()
  }, [])
  
    const getHistory=async()=>{
      try {
        const result=await getHistoryAPI()
        console.log(result);
        setHistory(result.data)
        
      } catch (err) {
        console.log(err);
        
      }
    }
    const deleteHistory=async(id)=>{
    try{
      const result=await deleteHistoryAPI(id)
      if(result.status>=200 &&result.status<300)
        getHistory()

    }
    catch(err){
      console.log(err);
      

    }
   }

  return (
    <>
      <div className='container  my-5 d-flex align-items-center justify-content-between'>
        <h1 className='text-primary'>Watch History</h1>
        <Link to={'/home'} className='text-decoration-none fw-bold text-danger'>Back to <i className="fa-solid fa-house"></i></Link>
      </div>
      { history.length>0? <table className='container w-100 table'>
        <thead>
          <tr>
            <th>#</th>
            <th>Caption</th>
            <th>Url</th>
            <th>Date & Time</th>
            <th>...</th>
          </tr>
        </thead>
        <tbody >
             {
              history.map((his,index)=>(
                <tr>
                  <td>{index+1}</td>
                  <td>{his.caption}</td>
                  <td><a href='{his.youtubeUrl}'></a>{his.youtubeUrl}</td>
                  <td>{his.dataTime}</td>
                  <td>
                    <button onClick={()=>deleteHistory(his.id)} className='btn'><i className='fa-solid fa-trash text-danger'></i></button>
                  </td>
                </tr>

              ))
             }
        </tbody>
      </table>
      :
      <div>
        <h1 className='text-danger'>No Video Watched Yet</h1>
      </div>

      }
    </>
  )
}


export default History