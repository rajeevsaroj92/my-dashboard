import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";

export default function About() {
  // const [date, setDate] = useState("");
  // const [time, setTime] = useState("");

  // useEffect(() => {
  //   const timer = setInterval(() => {
  //     const dateTime = new Date();
  //     const newDate = dateTime.toLocaleDateString();
  //     const newTime = dateTime.toLocaleTimeString();
  //     setDate(newDate);
  //     setTime(newTime);
  //   }, 1000);

  //   return () => clearInterval(timer);
  // }, []);

  return (
    <Container>
      Hello About us
    </Container>
  );
}
