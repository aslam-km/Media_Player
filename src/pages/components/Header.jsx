import React from 'react'
import { Container, Navbar } from 'react-bootstrap'

function Header() {
  return (

    <Navbar className="bg-danger">
      <Container>
        <Navbar.Brand className='text-light fw-bolder'>
          <i className='fa-solid fa-photo-film'></i>{' '}
          Media Player
        </Navbar.Brand>
      </Container>
    </Navbar>
  )
}

export default Header