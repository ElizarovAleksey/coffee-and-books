import React, { useState } from "react";
import axios from "axios";
import bgBooking from "../assets/backgrounds/bg-booking.jpg";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: 1,
  });

  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Проверка на заполненность
    if (!form.name || !form.phone || !form.date || !form.time) {
      setStatus({ type: "error", text: "Пожалуйста, заполните все поля" });
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/bookings", form);
      setStatus({
        type: "success",
        text: "Бронирование успешно отправлено! Мы скоро свяжемся с вами ☕",
      });
      setForm({ name: "", phone: "", date: "", time: "", guests: 1 });
    } catch (err) {
      setStatus({
        type: "error",
        text: "Произошла ошибка при отправке. Попробуйте позже.",
      });
    }
  };

  return (
    <section
      className="relative bg-cover bg-center min-h-screen flex items-center justify-center"
      style={{ backgroundImage: `url(${bgBooking})` }}
    >
      {/* Затемнение фона */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Форма */}
      <div className="relative z-10 bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl max-w-md w-[90%] text-coffee">
        <h1 className="text-3xl font-serif text-center mb-6">
          Забронировать столик
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold mb-1">Имя</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-cream rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-coffee"
              placeholder="Введите ваше имя"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Телефон</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-cream rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-coffee"
              placeholder="+7 (___) ___-__-__"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Дата</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full border border-cream rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-coffee"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Время</label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className="w-full border border-cream rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-coffee"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1">Количество гостей</label>
            <input
              type="number"
              name="guests"
              value={form.guests}
              min="1"
              max="10"
              onChange={handleChange}
              className="w-full border border-cream rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-coffee"
            />
          </div>

          <button
            type="submit"
            className="btn w-full bg-coffee text-cream py-2 rounded-lg mt-4"
          >
            Отправить бронь
          </button>
        </form>

        {/* Сообщение о статусе */}
        {status && (
          <p
            className={`mt-4 text-center font-medium ${
              status.type === "success"
                ? "text-green-700"
                : "text-red-700"
            }`}
          >
            {status.text}
          </p>
        )}
      </div>
    </section>
  );
}
