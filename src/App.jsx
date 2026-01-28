import React from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Banner from "./components/Banner/Banner";
import Category from "./components/Category/Category";
import Products from "./components/Products/Products";

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <Category
        title="Learn What Matters to You"
        subTitle="Choose from a wide range of subjects, taught by real-world experts."
      />
      <Products
        title="Learn What Matters to You"
        subTitle="Choose from a wide range of subjects, taught by real-world experts."
      />
    </>
  );
}

export default App;
