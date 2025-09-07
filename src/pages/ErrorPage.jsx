import Button from "react-bootstrap/Button";
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Container } from "react-bootstrap";

export default function ErrorPage() {
  let navigate = useNavigate();
  let handleBack = () => {
    navigate(-1);
  };
  return (
    <>
      <Container>
        <div className="d-flex align-items-center justify-content-center flex-column" style={{height:'100vh'}}>
          <h1 className="mb-4">404 Error Page</h1>
          <div className="d-flex">
            <NavLink to="/" className="btn btn-primary me-3">
            Back to home Page
          </NavLink>
          <Button variant="outline-danger" onClick={handleBack}>
            Danger
          </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
