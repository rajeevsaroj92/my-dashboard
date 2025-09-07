import React from "react";

export async function GetProductDetails({ params }) {
    //console.log(params,'44444444');
  try {
    let response = await fetch(
      `https://fakestoreapi.com/${import.meta.env.VITE_PRODUCT_KEY}/${params.ProductItemID}`
    )
    let result = await response.json();
    return result;
  } catch (Error) {
    console.log("Some thing went wrong", Error);
  }
}
