import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#f3f3f3" }}>
      <Link to="/">Главная</Link> |{" "}
      <Link to="/menu">Меню</Link> |{" "}
      <Link to="/booking">Бронирование</Link> |{" "}
      <Link to="/contact">Контакты</Link>
    </nav>
  );
}
