import React from 'react'
import { Navbar, Container, Nav, Form, Button, } from 'react-bootstrap';
const NavBar = () => {
  return (
    // Navbar
    <div>
      <Navbar bg="black" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">MOVIES</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#features">Features</Nav.Link>
            <Nav.Link href="#pricing">Pricing</Nav.Link>

          </Nav>
        </Container>
      </Navbar>
    </div>
  );
}

export default NavBar