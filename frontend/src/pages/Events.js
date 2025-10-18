import React, { useState } from "react";
import bgMain from "../assets/backgrounds/bg-main.jpg";
import eventMeeting from "../assets/misc/event-meeting.jpg";
import eventCoffeeBook from "../assets/misc/event-coffee-book.jpg";
import eventDesserts from "../assets/misc/event-desserts.jpg";
import eventBooksStack from "../assets/misc/event-books-stack.jpg";
import eventFacts from "../assets/misc/event-facts.jpg";

export default function Events() {
  const [registeredEvent, setRegisteredEvent] = useState(null);

  const events = [
    {
      id: 1,
      title: "Вечер с писателем",
      date: "25 октября 2025",
      time: "18:00",
      description:
        "Живое общение с современными авторами в уютной атмосфере кофейни. Вечер ароматного кофе, литературы и вдохновения.",
      image: eventMeeting,
      status: "upcoming",
    },
    {
      id: 2,
      title: "Акция «Кофе за книгу»",
      date: "27 октября 2025",
      time: "Весь день",
      description:
        "Принесите любую прочитанную книгу и получите чашку кофе бесплатно! Дарим тепло и создаём библиотеку для всех.",
      image: eventCoffeeBook,
      status: "upcoming",
    },
    {
      id: 3,
      title: "Сладкий уикенд — день десертов",
      date: "3 ноября 2025",
      time: "12:00",
      description:
        "Попробуйте фирменные десерты и авторские напитки. Для гостей — дегустация и скидки на любимые сладости.",
      image: eventDesserts,
      status: "upcoming",
    },
    {
      id: 4,
      title: "Книжный клуб: обсуждаем классику",
      date: "12 сентября 2025",
      time: "17:00",
      description:
        "Совместное чтение и обсуждение произведений в уютной обстановке. Приходите с любимой книгой!",
      image: eventBooksStack,
      status: "past",
    },
    {
      id: 5,
      title: "5 удивительных фактов о кофе",
      date: "20 августа 2025",
      time: "Онлайн-статья",
      description:
        "Познавательная публикация от нашего бариста. Узнайте, что делает кофе уникальным напитком и как мы выбираем лучшие зёрна.",
      image: eventFacts,
      status: "past",
    },
  ];

  const upcoming = events.filter((e) => e.status === "upcoming");
  const past = events.filter((e) => e.status === "past");

  const handleRegister = (id) => {
    const ev = events.find((e) => e.id === id);
    setRegisteredEvent(ev.title);
    setTimeout(() => setRegisteredEvent(null), 4000);
  };

  return (
    <div
      className="bg-cover bg-center min-h-screen text-coffee"
      style={{ backgroundImage: `url(${bgMain})` }}
    >
      <div className="bg-white/80 min-h-screen backdrop-blur-sm py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-serif text-center mb-10">
            Блог и Мероприятия
          </h1>

          {/* === Блок анонсов === */}
          <h2 className="text-2xl font-serif mb-6">Предстоящие события</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-12">
            {upcoming.map((event, index) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1 duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5 flex flex-col justify-between h-[280px]">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">
                      {event.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      📅 {event.date} · 🕒 {event.time}
                    </p>
                    <p className="text-gray-700 text-sm mb-4">
                      {event.description}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRegister(event.id)}
                    className="btn text-sm py-1 px-3 bg-coffee text-cream hover:bg-[#3a2404]"
                  >
                    Зарегистрироваться
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* === Уведомление об успешной регистрации === */}
          {registeredEvent && (
            <div className="text-center mb-12 animate-fade-in">
              <div className="inline-block bg-cream text-coffee px-6 py-3 rounded-lg shadow-lg">
                ✅ Вы успешно зарегистрировались на мероприятие «{registeredEvent}»
              </div>
            </div>
          )}

          {/* === Прошедшие события === */}
          <h2 className="text-2xl font-serif mb-6">Архив прошедших мероприятий</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-16">
            {past.map((event, index) => (
              <div
                key={event.id}
                className="bg-white/90 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover grayscale hover:grayscale-0 transition"
                />
                <div className="p-5">
                  <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    📅 {event.date} · 🕒 {event.time}
                  </p>
                  <p className="text-gray-700 text-sm">{event.description}</p>
                  <p className="text-cream text-sm italic mt-3 bg-coffee rounded-md px-3 py-1 inline-block">
                    Фотоотчёт доступен в Instagram
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* === Футер === */}
          <footer className="text-center text-sm text-gray-700">
            © 2025 Кофейня «Кофе и Книги» · Все права защищены
          </footer>
        </div>
      </div>
    </div>
  );
}
