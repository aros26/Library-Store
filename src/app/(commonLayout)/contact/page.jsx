"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setStatus("idle");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setFeedback("Please fill in all fields.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    // simulate API call
    setTimeout(() => {
      setStatus("success");
      setFeedback("✅ Your message has been sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col px-6 py-16 bg-gray-50 overflow-y-auto">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-center mb-10">
        Contact Us 📞
      </h1>

      {/* Container */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div className="bg-white rounded-2xl shadow-md p-8 h-full">
          <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have questions about your orders, books, or anything else? Send us a message or use the details below.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li>📧 Email: support@bookshop.com</li>
            <li>📍 Location: Dhaka, Bangladesh</li>
            <li>⏰ Support Hours: 9 AM – 8 PM</li>
            <li>📞 Phone: +880 1234 567890</li>
          </ul>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-md p-8 h-full overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.email}
              onChange={handleChange}
            />
            <textarea
              name="message"
              rows="6"
              placeholder="Your Message"
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            <button
              type="submit"
              disabled={status === "loading"}
              className={`w-full py-3 rounded-lg text-white font-medium transition
                ${
                  status === "loading"
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>

            {feedback && (
              <p
                className={`text-sm mt-2 ${
                  status === "success"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
