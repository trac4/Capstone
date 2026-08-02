import React, {useState} from "react";
import { NavLink, Outlet, useLocation, Link } from "react-router-dom";


//New Way: Navbar is stored in here. this layout will be the second element shown inside the body when the DOM loads. This will be passed as a prop to the parent route component (found in app component) so that all the routes can be connected. When a user is on any of those routes, they will show up in the main element thanks to the Outlet component allowing those routes to be shown
export default function MainLayout() {

  return (
    <div className="main-layout">
      <header>
        <h1 id="Logo"><Link to= '/'>Lexom</Link></h1>
        <nav>
          <NavLink to="game">Play Game</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
