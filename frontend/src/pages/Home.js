import React from "react";
import bgMain from "../assets/backgrounds/bg-main.jpg";
import logoMain from "../assets/logo/logo-main.png";
import coffeeImg from "../assets/menu/menu-coffee.jpg";
import breakfastImg from "../assets/menu/menu-breakfast.jpg";
import dessertImg from "../assets/menu/menu-dessert.jpg";
import reviewsBg from "../assets/backgrounds/bg-reviews.jpg";

// События
import eventCoffeeBook from "../assets/misc/event-coffee-book.jpg";
import eventMeeting from "../assets/misc/event-meeting.jpg";
import eventDesserts from "../assets/misc/event-desserts.jpg";

export default function Home() {
  const events = [
    {
      id: 1,
      title: "Вечер с писателем",
      date: "25 октября 2025",
      time: "18:00",
      image: eventMeeting,
      description:
        "Встреча с современным автором и обсуждение новых книг. Уют, аромат кофе и вдохновение.",
    },
    {
      id: 2,
      title: "Акция «Кофе за книгу»",
      date: "27 октября 2025",
      time: "Весь день",
      image: eventCoffeeBook,
      description:
        "Принесите книгу — получите кофе бесплатно! Поддержим обмен хорошими историями.",
    },
    {
      id: 3,
      title: "Сладкий уикенд",
      date: "3 ноября 2025",
      time: "12:00",
      image: eventDesserts,
      description:
        "День фирменных десертов и авторских напитков. Для гостей — дегустация и подарки!",
    },
  ];

  return (
    <div className="text-coffee bg-milk">
      {/* === Hero Section === */}
      <section
        className="relative bg-cover bg-center min-h-screen flex flex-col justify-center items-center text-center animate-fade-in"
        style={{ backgroundImage: `url(${bgMain})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center px-6">
          <img
            src={logoMain}
            alt="Логотип Кофейни"
            className="w-48 mb-6 drop-shadow-lg animate-slide-up"
          />
          <h1 className="text-5xl md:text-6xl font-serif text-cream mb-4 animate-slide-up delay-100">
            Кофейня «Кофе и Книги»
          </h1>
          <p className="text-lg md:text-xl text-cream/90 mb-6 animate-slide-up delay-200">
            Уютное место для любителей кофе и хороших книг
          </p>
          <div className="space-x-4 animate-slide-up delay-300">
            <a
              href="/menu"
              className="btn bg-cream text-coffee hover:bg-[#c6a676]"
            >
              Посмотреть меню
            </a>
            <a
              href="/booking"
              className="btn bg-coffee text-cream hover:bg-[#3a2404]"
            >
              Забронировать столик
            </a>
          </div>
        </div>
      </section>

      {/* === Popular Menu Section === */}
      <section className="py-12 bg-milk animate-fade-in delay-400">
        <h2 className="text-3xl font-serif text-center mb-8">
          Наши популярные предложения
        </h2>
        <div className="flex flex-wrap justify-center gap-6 px-4">
          {[{ src: coffeeImg, title: "Классический кофе" },
            { src: breakfastImg, title: "Завтрак с авокадо и лососем" },
            { src: dessertImg, title: "Домашний десерт с кремом" }
          ].map((item, index) => (
            <div
              key={index}
              className="card w-72 transform transition-all duration-500 hover:scale-105 hover:-translate-y-1 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="overflow-hidden rounded-lg shadow-lg">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-48 object-cover hover:opacity-90 transition duration-300"
                />
              </div>
              <h3 className="text-xl font-semibold mt-3 text-center">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* === Events Section === */}
      <section className="py-16 bg-cream/20 animate-fade-in delay-500">
        <h2 className="text-3xl font-serif text-center mb-10">
          Ближайшие события
        </h2>
        <div className="max-w-6xl mx-auto grid gap-8 px-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <img
                src={event.image}
                alt={event.title}
                className="h-48 w-full object-cover hover:opacity-90 transition duration-300"
              />
              <div className="p-5 flex flex-col justify-between h-[260px]">
                <div>
                  <h3 className="text-xl font-semibold mb-1">{event.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    📅 {event.date} · 🕒 {event.time}
                  </p>
                  <p className="text-gray-700 text-sm mb-3">
                    {event.description}
                  </p>
                </div>
                <a
                  href="/events"
                  className="btn text-sm py-1 px-3 bg-coffee text-cream hover:bg-[#3a2404] text-center"
                >
                  Подробнее
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="/events"
            className="inline-block bg-coffee text-cream px-6 py-2 rounded-full hover:bg-[#3a2404] transition"
          >
            Смотреть все события
          </a>
        </div>
      </section>

      {/* === Reviews Section === */}
      <section
        className="relative bg-cover bg-center text-cream py-16 animate-fade-in delay-600"
        style={{ backgroundImage: `url(${reviewsBg})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif mb-8">Отзывы наших гостей</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Анна",
                text: "Прекрасное место! Кофе великолепный, атмосфера просто волшебная — книги, аромат и уют.",
              },
              {
                name: "Дмитрий",
                text: "Прихожу поработать или почитать — отличная музыка и вежливый персонал. Рекомендую!",
              },
              {
                name: "Екатерина",
                text: "Бронировали столик на двоих, всё прошло идеально. Идеальное сочетание кофе и книг ❤️",
              },
            ].map((review, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm p-4 rounded-xl shadow-lg animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <p className="italic mb-3">“{review.text}”</p>
                <p className="font-semibold text-cream">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === Footer === */}
      <footer className="bg-coffee text-cream text-center py-4 mt-12 animate-fade-in delay-800">
        <p>© 2025 Кофейня «Кофе и Книги». Все права защищены.</p>
      </footer>
    </div>
  );
}
