import React, { useState } from "react";
import bgContacts from "../assets/backgrounds/bg-contacts.jpg";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus({ type: "error", text: "Пожалуйста, заполните все поля" });
      return;
    }

    setStatus({
      type: "success",
      text: "Сообщение успешно отправлено! Мы ответим вам в ближайшее время ☕",
    });

    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      className="relative bg-cover bg-center min-h-screen text-coffee"
      style={{ backgroundImage: `url(${bgContacts})` }}
    >
      {/* Затемнение фона */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Контейнер контента */}
      <div className="relative z-10 max-w-6xl mx-auto py-16 px-6 flex flex-col lg:flex-row gap-10">
        {/* === Левая колонка: Контакты === */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-8 flex-1">
          <h1 className="text-4xl font-serif mb-6 text-center lg:text-left">
            Контакты
          </h1>

          <div className="space-y-4 mb-8">
            <p>
              📍 <span className="font-semibold">Адрес:</span> г. Калуга ул. Автозаводская, 15
            </p>
            <p>
              ☎️ <span className="font-semibold">Телефон:</span>{" "}
              <a href="tel:+79001234567" className="hover:text-cream">
                +7 (956) 123-00-05
              </a>
            </p>
            <p>
              ✉️ <span className="font-semibold">Email:</span>{" "}
              <a href="mailto:info@coffeeandbooks.ru" className="hover:text-cream">
                KofeiKnigi@mail.ru
              </a>
            </p>
          </div>

          {/* === График работы === */}
          <h2 className="text-2xl font-serif mb-3">🕒 График работы</h2>
          <ul className="text-gray-800 mb-8">
            <li>Понедельник — Пятница: 08:00 – 19:00</li>
            <li>Суббота — Воскресенье: 09:00 – 16:00</li>
          </ul>

          {/* === Соцсети === */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-cream">
              <i className="fab fa-MAX"></i> MAX
            </a>
            <a href="#" className="hover:text-cream">
              <i className="fab fa-telegram"></i> Telegram
            </a>
            <a href="#" className="hover:text-cream">
              <i className="fab fa-vk"></i> VK
            </a>
          </div>
        </div>

        {/* === Правая колонка: Карта и форма === */}
        <div className="flex-1 space-y-6">
          {/* Карта */}
          <div className="overflow-hidden rounded-2xl shadow-lg border-4 border-cream">
            <iframe
              title="Карта кофейни"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2244.3082852280147!2d37.61749751593337!3d55.755826980553376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54a5f0f8f0a7b%3A0xd7f9f96c4ffb76c!2z0JzQvtGB0LrQstCwLCDQnNC-0YHQu9Cw0LLRgdC60LjQuSDQutCw0YDQvNCw0Y8g0LrRg9C70LjRhtCwLCDQm9C-0YDRgtC-0LLQsNGC0LXQvQ!5e0!3m2!1sru!2sru!4v1614074642600!5m2!1sru!2sru"
              width="100%"
              height="300"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

          {/* Форма обратной связи */}
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-serif mb-4 text-center">
              Напишите нам
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Ваше имя"
                className="w-full border border-cream rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-coffee"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Ваш email"
                className="w-full border border-cream rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-coffee"
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Ваше сообщение..."
                className="w-full border border-cream rounded-lg p-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-coffee"
              ></textarea>
              <button
                type="submit"
                className="btn w-full bg-coffee text-cream py-2 rounded-lg"
              >
                Отправить
              </button>
            </form>

            {status && (
              <p
                className={`mt-4 text-center font-medium ${
                  status.type === "success" ? "text-green-700" : "text-red-700"
                }`}
              >
                {status.text}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Футер */}
      <footer className="relative z-10 bg-coffee text-cream text-center py-4 mt-10">
        <p>© 2025 Кофейня «Кофе и Книги». Все права защищены.</p>
      </footer>
    </section>
  );
}
