import React, {useState} from "react";
import Navigation from "../components/Navbar";
import Footer from "../components/footer";
import { Outlet,useNavigation } from "react-router-dom";
import Loding from "../components/Loding";
import Sidebar from "../components/Sidebar";
import Home from "../Pages/Home";

export default function DashboardLayout() {

  const [isOpen, setIsOpen] = useState(false);

  let nevigation = useNavigation();
  if(nevigation.state === "loading"){
    return(
      <Loding />
    )
  }
  return (
    <>
      <Sidebar isOpen = {isOpen}/>
      <Navigation isOpen = {isOpen} setIsOpen={setIsOpen} />
        <Outlet />
      <Footer />
    </>
  );
}
