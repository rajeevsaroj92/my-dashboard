import React from "react";

export async function GetApiData() {
  try {
    let response = await fetch(
      `https://www.omdbapi.com/?s=kabhi&apikey=${import.meta.env.VITE_API_KEY}`
    );
    let result = await response.json();
    return result.Search;
  } catch (error) {
    console.log(error);
  }
}
