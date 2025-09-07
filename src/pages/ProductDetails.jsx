import React from "react";
import { Button, Container } from "react-bootstrap";
import { useLoaderData } from "react-router-dom";

function ProductDetails() {
  const productItem = useLoaderData();
  //console.log("5555555555", productItem);
  const { image, price, title, rating, description } = productItem;
  return (
    <Container>
      <div className="row">
        <div className="col-sm-5">
          <img className="img-fluid" src={image} alt="" />
        </div>
        
        <div className="col-sm-7 py-5 d-flex align-items-start justify-content-center flex-column">
          <h4 className="mb-4">
            Title: {title}
          </h4>
          <h1>$ {price}</h1>

          <p>Rating: {rating.rate}</p>
          <p>{description}</p>
          <Button variant="primary" size="lg">Buy Now</Button>
        </div>
      </div>
    </Container>
  );
}

export default ProductDetails;
