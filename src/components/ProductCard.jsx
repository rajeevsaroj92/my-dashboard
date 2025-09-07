import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { NavLink } from "react-router-dom";
import { Image } from "react-bootstrap";

function ProductCard({ ProductItem }) {
  ///console.log(ProductItem, "333");
  return (
    <>
      <Card className="mb-4 p-4">
        <div style={{ minHeight: "350px", overflow: "hidden" }}>
            <div className="d-flex align-items-center  mb-2" style={{height:'300px'}}>
          <Card.Img
            variant="top"
            src={ProductItem.image}
            className="rounded-0"
            style={{ height:'100%', objectFit: "contain"}}
          />
          </div>
        </div>
        <Card.Body className="p-0">
          <Card.Title>{ProductItem.title.substr(0, 20) + "..."}</Card.Title>
          <Card.Text>
            
          </Card.Text>
          <Card.Text className="d-flex">
            <span>$ {ProductItem.price} </span> <span className="ms-auto">Rating {ProductItem.rating.rate}</span>
          </Card.Text>
          <Card.Text>
           {ProductItem.description.substr(0, 85) + '...'}
          </Card.Text>
          <NavLink to={`/products/${ProductItem.id}`}>
            <Button variant="primary w-100 rounded-0">More Details</Button>
          </NavLink>
        </Card.Body>
      </Card>
    </>
  )
}

export default ProductCard;
