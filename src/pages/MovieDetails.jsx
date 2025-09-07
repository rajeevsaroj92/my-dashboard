import React from "react";
import { useLoaderData, useParams } from "react-router-dom";
import styles from "./MovieDetails.module.css";

export default function MovieDetails() {
  // const param = useParams();
  // console.log(param, '2222');
  const movieData = useLoaderData();
  const { Poster, Title, Plot, Actors, imdbRating, Writer } = movieData;
  return (
    <>
      <div className={styles['movie-card']}>
        <div className="mx-3">
          <img src={Poster} alt="" />
        </div>
        <div>
          <h1>
            <b>Title:</b> {Title}
          </h1>
          <p>
            <b>Plot:</b> {Plot}
          </p>
          <p>
            <b>Actors:</b> {Actors}
          </p>
          <p>
            <b>imdbRating:</b>{" "}
            <span className={imdbRating > 5 ? styles.green : styles.orange}>
              {imdbRating}
            </span>
          </p>
          <p>
            <b>Writer:</b> {Writer}
          </p>
          <button className={`${styles.btn} ${imdbRating > 5 ? styles.primaryBtn : styles.SeconderyBtn}`}>Warch Naw</button>
        </div>
      </div>
    </>
  );
}
