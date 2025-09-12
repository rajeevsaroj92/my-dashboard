import { Button, Container } from "react-bootstrap";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink, useNavigate } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";



function Navigation({ isOpen, setIsOpen }) {

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <>
      <Navbar className="" bg="primary" data-bs-theme="dark">
        <Container>
          {isOpen ? (
            <span className="me-4" onClick={() => setIsOpen(!isOpen)}>
              <IoMdClose style={{ color: "#fff" }} />
            </span>
          ) : (
            <span className="me-4" onClick={() => setIsOpen(!isOpen)}>
              <CiMenuBurger style={{ color: "#fff" }} />
            </span>
          )}

          <NavLink className="navbar-brand" href="#home">
            Navbar
          </NavLink>
          <Nav className="ms-auto">
            <NavLink className="nav-link" to="/">
              Home
            </NavLink>
            <NavLink className="nav-link" to="/about">
              About
            </NavLink>
            <NavLink className="nav-link" to="/products">
              Products
            </NavLink>
            <NavLink className="nav-link" to="/movie">
              Movie
            </NavLink>
            <NavLink className="nav-link" to="/blogs">
              Blog
            </NavLink>
            <NavLink className="nav-link" to="/contact">
              Contact
            </NavLink>
            <NavLink>
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </NavLink>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default Navigation;
