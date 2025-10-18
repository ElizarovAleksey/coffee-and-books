import React, { useState } from "react";
import coffeeImg from "../assets/menu/menu-coffee.jpg";
import beansImg from "../assets/menu/menu-beans.jpg";
import breakfastImg from "../assets/menu/menu-breakfast.jpg";
import dessertImg from "../assets/menu/menu-dessert.jpg";
import coffeeTypesImg from "../assets/menu/menu-coffee.jpg";

export default function Menu() {
  const categories = ["Все", "Кофе", "Десерты", "Завтраки"];
  const [activeCategory, setActiveCategory] = useState("Все");

  const menuItems = [
    {
      id: 1,
      title: "Эспрессо",
      category: "Кофе",
      description: "Классический итальянский кофе с насыщенным вкусом.",
      price: "150 ₽",
      image: coffeeImg,
    },
    {
      id: 2,
      title: "Капучино",
      category: "Кофе",
      description: "Нежная молочная пенка и сбалансированный вкус кофе.",
      price: "180 ₽",
      image: coffeeTypesImg,
    },
    {
      id: 3,
      title: "Домашний чизкейк",
      category: "Десерты",
      description: "Лёгкий сливочный чизкейк с шоколадной стружкой.",
      price: "250 ₽",
      image: dessertImg,
    },
    {
      id: 4,
      title: "Омлет с лососем и авокадо",
      category: "Завтраки",
      description: "Пышный омлет с кусочками лосося, сливочным сыром и авокадо.",
      price: "320 ₽",
      image: breakfastImg,
    },
    {
      id: 5,
      title: "Зёрна арабики 200г",
      category: "Кофе",
      description: "Ароматные зёрна среднего обжаривания для настоящих гурманов.",
      price: "450 ₽",
      image: beansImg,
    },
  ];

  const filteredItems =
    activeCategory === "Все"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-milk min-h-screen py-12">
      {/* === Заголовок === */}
      <h1 className="text-4xl font-serif text-center text-coffee mb-8">
        Меню кофейни
      </h1>

      {/* === Фильтры === */}
      <div className="flex justify-center mb-10 space-x-4 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              activeCategory === cat
                ? "bg-coffee text-cream"
                : "bg-cream text-coffee hover:bg-[#e3caa5]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* === Сетка меню === */}
      <div className="max-w-6xl mx-auto grid gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-48 w-full object-cover"
            />
            <div className="p-5 flex flex-col justify-between h-[220px]">
              <div>
                <h3 className="text-xl font-semibold text-coffee mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-700 text-sm mb-3">{item.description}</p>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-bold text-lg text-coffee">
                  {item.price}
                </span>
                <button className="btn text-sm py-1 px-3">Добавить</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
