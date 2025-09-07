import React from "react";

export async function GetMovieDetails({ params }) {
    console.log(params,'11111', import.meta.env.VITE_API_KEY);
  try {
    let response = await fetch(
      `https://www.omdbapi.com/?i=${params.movieID}&apikey=${import.meta.env.VITE_API_KEY}`
    );
    let result = await response.json();
    return result;
  } catch (Error) {
    console.log("Some thing went wrong", Error);
  }
}
