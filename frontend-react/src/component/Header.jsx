import React from "react";
import Button from "./Button";

const Header = () => {
  return (
    <nav className="navbar container py-3 d-flex align-items-center justify-content-between">
      
      <a className="navbar-brand text-light fs-4 fw-bold" href="#">
        Stock Prediction Portal
      </a>

    <div className="d-flex gap-3">
        <Button text='Login' />
        <Button text='Sign Up' class ="btn-info"/>
    </div>

    </nav>
  );
};

export default Header;