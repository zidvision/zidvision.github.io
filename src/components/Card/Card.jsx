import React from "react";
import "./Card.css";
import { Link } from "react-router-dom";

const Card = ({ title, image, link }) => {
  return (
    <Link className="card" to={link}>
      <h1>{title}</h1>
      <div className="hovercard">
        <img src={image} alt="" />
      </div>
    </Link>
  );
};

export default Card;
