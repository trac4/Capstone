import {useState } from "react";
import React from "react";
import Question from "./Components/Question";

import {Route, Link, createBrowserRouter, createRoutesFromElements, RouterProvider} from 'react-router-dom'
import MainLayout from "./Layouts/MainLayout";
import Home from "./Pages/Home";
import Instructions from "./Pages/Instructions";
import GamePage from "./Pages/GamePage";




const router = createBrowserRouter (
  createRoutesFromElements(
    <Route path="/" element = {<MainLayout/>}>
      <Route index element = {<Home/>}/>
      <Route path = 'game' element = {<GamePage/>}/>

    </Route>
  ))

function App() {

  return (
    <>
      <RouterProvider router={router}/>
    </>
  );
}

export default App;
