import React, { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    if (!form.name || !form.email || !form.phone || !form.message)
      return setStatus("****Please fill all fields****");
    if (!validateEmail(form.email))
      return setStatus("Please enter a valid email.");

    try {
      const res = await axios.post("https://vernanbackend.ezlab.in/api/contact-us/", form);
      if (res.status === 200 || res.status === 201) {
        setStatus("Form Submitted");
        setForm({ name: "", email: "", phone: "", message: "" });
      }
    } catch {
      setStatus("Submission failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] overflow-hidden relative"
        style={{ 
          backgroundImage: "url('/design/background.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
         }}>

      <img
        src="/design/bottomLeft.png"
        alt="Decoration Top Right"
        className="absolute top-0 right-0 w-[300px] md:w-[400px] object-contain opacity-60 z-0 pointer-events-none "
      />

      <img
        src="/design/topRight.png"
        alt="Decoration Bottom Left"
        className="absolute bottom-0 left-0 w-[300px] md:w-[400px] object-contain opacity-60 z-0 pointer-events-none"
      />

      <div className="sticky top-0 z-10">
        <img
          src="/design/Navbar.png"
          alt="Navbar"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center flex-grow:1 px-6 md:px-20 py-12 gap-12">
        
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-gray-800 text-lg leading-relaxed max-w-md mx-auto md:mx-0 font-[Instrument Sans]">
            Whether you have an idea, a question, or simply want 
            to explore how we can work together, we're just a 
            message away. Let's catch up over coffee ☕. 
            Great stories always begin with a good conversation.
          </p>
        </div>

        <div className="md:w-1/2 p-8 max-w-md w-full">
          <h2 className="text-2xl font-[Halant] text-[#252729] mb-2 text-center">
            Join the Story
          </h2>
          <p className="font-[Instrument Sans] text-gray-600 mb-6 text-center">
            Ready to bring your vision to life? Let's talk.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your name*"
              value={form.name}
              onChange={handleChange}
              className="border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-orange-300"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email*"
              value={form.email}
              onChange={handleChange}
              className="border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-orange-300"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone*"
              value={form.phone}
              onChange={handleChange}
              className="border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-orange-300"
            />
            <textarea
              name="message"
              placeholder="Your message*"
              value={form.message}
              onChange={handleChange}
              className="border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-orange-300 min-h-[120px]"
            />
            <div className="flex justify-center mt-2">
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-full transition duration-200 cursor-pointer font-[Instrument Sans]"
              >
                Submit
              </button>
            </div>
          </form>

          {status && (
            <p className="text-center text-green-700 mt-4">{status}</p>
          )}

          <div className="flex items-center justify-center gap-4 text-gray-700 text-sm mt-6">
            <a
              href="mailto:vernal@vernalfilms.co.in"
              className="hover:text-orange-600"
            >
              vernita@vernanfilms.co.in
            </a>
            <span className="text-gray-400">|</span>
            <span className="text-orange-600 font-medium">
              +91 98736 84567
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;