import React from 'react'
import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <>
      <div className='row'>
        <div className="col-lg-6 py-5 ps-5">
          <div className='my-5 ms-5'>
            <h1 className='fw-bold' style={{ fontFamily: 'dancing script' }}>Welcome To <span className='text-danger fw-bold'>Media Player</span></h1><br />
            <p className='text-align-justify' style={{ fontSize: '20px' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas rem perferendis, dolore suscipit culpa voluptatum consectetur aliquid aspernatur ut? Eveniet ullam sint blanditiis tempore? Quasi accusamus repellendus ducimus tempore nemo?Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis aliquam laudantium rerum asperiores vitae esse dolores illo veniam sint explicabo, doloribus tenetur minus nihil, repellat laboriosam. Aut accusamus quis cum?</p><br />
            <Link to={'/home'}>
              <button className='btn btn-danger text-light fw-bold'>Get Started</button>
            </Link>
          </div>
        </div>
        <div className="col-lg-6">
          <img src="https://i.pinimg.com/originals/dd/31/70/dd31709fcfaff53d009727a0e7f13a5f.gif" alt="" width={700} />
        </div>
      </div>
      <div className='container'>
        <h1 className='text-primary text-center' style={{ fontSize: '40px', fontFamily: 'Dancing Script' }}>features</h1>


        <div className='row m-5'>
          <div className='col-lg-4 text-center'>
            <Card className='p-3 rounded' style={{ width: '18rem' }}>
              <Card.Img variant="top" src="https://images.dwncdn.net/images/t_app-icon-l/p/a70ba6fe-54ce-11e7-948d-d972cd32ea95/2924187877/13632_4-78647475-logo" />
              <Card.Body>
                <Card.Title className=' fw-bold'>Managing Videos</Card.Title>
                <Card.Text>
                  Users can Upload,View and remove the videos
                </Card.Text>
              </Card.Body>
            </Card>

          </div>
          <div className='col-lg-4 text-center'>
            <Card className='p-3 rounded' style={{ width: '18rem' }}>
              <Card.Img variant="top" src="https://cdn-icons-png.flaticon.com/512/9304/9304546.png" />
              <Card.Body>
                <Card.Title className=' fw-bold'>Categorize videos</Card.Title>
                <Card.Text>
                  Users can categorize the video by drag and drop features
                </Card.Text>
              </Card.Body>
            </Card>

          </div>
          <div className='col-lg-4 text-center'>
            <Card className='p-3 rounded' style={{ width: '18rem' }}>
              <Card.Img variant="top" src="https://cdn1.iconfinder.com/data/icons/graph-1/100/08-512.png" />
              <Card.Body>
                <Card.Title className=' fw-bold'>Managing History</Card.Title>
                <Card.Text>
                  Users can manage the watch history of all videos
                </Card.Text>
              </Card.Body>
            </Card>

          </div>
        </div>
      </div>

      <div className='container'>

        <div className="row border p-3 border-light border-3 rounded  ">
          <div className='col-lg-6 '>
            <h1 className='text-primary' style={{ fontFamily: 'monoto' }}>Simple,Fast and Powerfull</h1>
            <div className='mt-4'>
              <p>
                <span className='text-primary'>Play Everithing:</span>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Incidunt sapiente, nesciunt repudiandae nobis cum, accusantium omnis quasi ducimus asperiores quisquam fugiat ab veniam hic, atque voluptatem ipsa mollitia maiores dicta. Lorem ipsum dolor sit amet consectetur adipisicing elit. Error officia recusandae eaque adipisci architecto ratione odit beatae quam totam sequi rerum dolores repellat ab earum tempora quod, vero voluptas corporis
              </p>

              <p>
                <span className='text-primary'>Mange videos:</span>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Incidunt sapiente, nesciunt repudiandae nobis cum, accusantium omnis quasi ducimus asperiores quisquam fugiat ab veniam hic, atque voluptatem ipsa mollitia maiores dicta. Lorem ipsum dolor sit amet consectetur adipisicing elit. Error officia recusandae eaque adipisci architecto ratione odit beatae quam totam sequi rerum dolores repellat ab earum tempora quod, vero voluptas corporis
              </p>

              <p>
                <span className='text-primary'>Watch History:</span>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Incidunt sapiente, nesciunt repudiandae nobis cum, accusantium omnis quasi ducimus asperiores quisquam fugiat ab veniam hic, atque voluptatem ipsa mollitia maiores dicta. Lorem ipsum dolor sit amet consectetur adipisicing elit. Error officia recusandae eaque adipisci architecto ratione odit beatae quam totam sequi rerum dolores repellat ab earum tempora quod
              </p>
            </div>
          </div>

          <div className='col-lg-6'>

            <iframe className='w-100 h-100' src="https://www.youtube.com/embed/nb_fFj_0rq8?si=AXSBXOB35qeUyJW1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

          </div>


        </div>

      </div>

    </>
  )
}

export default Landing