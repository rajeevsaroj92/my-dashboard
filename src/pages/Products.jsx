import React from 'react'
import { useLoaderData } from "react-router-dom";
import { Container } from 'react-bootstrap'
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import ProductData from '../components/ProductCard';

function Products() {

    const productData = useLoaderData();
    //console.log(productData,'22222')

  return (
    <Container>
      <Row>
      {(productData ?? []).map((curItem) => (
        <Col sm={3} key={curItem.id}>
          <ProductData ProductItem={curItem} />
        </Col>
      ))}
      </Row>
    </Container>
  )
}

export default Products
