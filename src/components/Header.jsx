import React from 'react';
import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom";
import './Header.css'

function Header() {
  const navigate = useNavigate();

  const goToSection = (section) => {
    navigate(`/?scroll=${section}`);
  };
  return (
    <Navbar bg="light" variant="light" expand="lg" style={{ position: "fixed", top: 0, width: "100%", zIndex: 100 }}>
      <Container fluid>
        <Navbar.Brand href="#home" className="d-flex align-items-center" >

          <svg width="27" height="27" viewBox="0 0 24 24" fill="#007bff" xmlns="http://www.w3.org/2000/svg" className="me-2">
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5L21 16z" />
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5L21 16z" opacity="0.8" />
          </svg>
          Tours & Travels
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Nav className="ms-auto">


            <Nav.Link as={Link} to="/">Home</Nav.Link>

            <Nav.Link onClick={() => goToSection("about")}>About</Nav.Link>
            <Nav.Link onClick={() => goToSection("tours")}>Tours</Nav.Link>
            <Nav.Link onClick={() => goToSection("tours")}>Packages</Nav.Link>
            <Nav.Link onClick={() => goToSection("contact")}>Contact</Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;