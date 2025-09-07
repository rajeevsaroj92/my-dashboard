import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { NavLink } from "react-router-dom";

export default function CardData({ movieItem }) {
  return (
    <>
      <Card className="mb-4">
        <div style={{ height: "350px", overflow: "hidden" }}>
          <Card.Img
            variant="top"
            src={movieItem.Poster}
            className="rounded-0"
            style={{ height: "100%" }}
          />
        </div>
        <Card.Body className="p-0">
          <NavLink to={`/movie/${movieItem.imdbID}`}>
            <Button variant="primary w-100 rounded-0">Watch Movie</Button>
          </NavLink>
        </Card.Body>
      </Card>
    </>
  );
}
