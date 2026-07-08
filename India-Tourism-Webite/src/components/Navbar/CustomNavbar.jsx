import { Link, NavLink } from 'react-router-dom';
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap';
import './CustomNavbar.css';

function CustomNavbar() {
  return (
    <Navbar className="custom-navbar" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/" className="brand-heading">
          INCREDIBLE INDIA
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link
              as={NavLink}
              to="/"
              end
              className="custom-nav-link"
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={NavLink}
              to="/contact"
              className="custom-nav-link"
            >
              Contact
            </Nav.Link>

            <NavDropdown title="Explore" id="explore-dropdown">
              <NavDropdown.Item as={NavLink} to="/travel">
                Travel
              </NavDropdown.Item>

              <NavDropdown.Item as={NavLink} to="/destinations">
                Destinations
              </NavDropdown.Item>

              <NavDropdown.Item as={NavLink} to="/experience">
                Experience
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;