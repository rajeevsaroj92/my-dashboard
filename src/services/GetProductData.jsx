import React from "react";

export async function GetProductData() {
  try {
    let response = await fetch(
      `https://fakestoreapi.com/${import.meta.env.VITE_PRODUCT_KEY}`
    )
    let result = await response.json();
    //console.log(result,'111111111111')
    return result
  } catch (error) {
    console.log(error)
  }
}
