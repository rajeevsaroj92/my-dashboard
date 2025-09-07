import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import Form from "react-bootstrap/Form";

export default function Contact() {
  return (
    <Container>
      <Row>
        <Col>
          <Form>
            <Form.Group className="mb-3" >
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="name" name="name" id="name" placeholder="Full Name" required/>
            </Form.Group>
            <Form.Group className="mb-3" >
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" name="email" id="email" placeholder="name@example.com" required/>
            </Form.Group>
            <Form.Group
              className="mb-3"
            >
              <Form.Label>Message</Form.Label>
              <Form.Control name="message" id="message" as="textarea" rows={5} placeholder="Message" required/>
            </Form.Group>
            <input type="submit" className="btn btn-primary" />
          </Form>
          
        </Col>
        <Col></Col>
      </Row>
    </Container>
  );
}
