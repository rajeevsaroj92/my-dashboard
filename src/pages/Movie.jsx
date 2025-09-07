import React from "react";
import { useLoaderData } from "react-router-dom";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import CardData from "../components/CardData";
import { Container } from "react-bootstrap";

export default function Movie() {
  const MovieData = useLoaderData();
  console.log(MovieData);
  return (
    <Container>
      <Row>
      {(MovieData ?? []).map((movieItem) => (
        <Col sm={3} key={movieItem.imdbID}>
          <CardData movieItem={movieItem} />
        </Col>
      ))}
      </Row>
    </Container>
  );
}
