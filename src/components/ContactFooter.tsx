import { useState } from "react";
import bg from "../assets/footer.jpg";

export default function ContactFooter() {
  const [sent, setSent] = useState(false);
  return (
    <footer
      id="contact"
      className="relative bg-[#0f1214] py-20 mt-12 overflow-hidden"
    >
      <img
        src={bg}
        alt="bg"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="font-heading text-3xl mb-4">Contact VyomGarud</h3>
          <p className="text-slate-300">
            Interested in collaboration or demo? Drop us a message.
          </p>
        </div>
        <div>
          {!sent ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input
                className="w-full p-3 bg-[#111418] rounded-md border border-slate-700 mb-3"
                placeholder="Name"
                required
              />
              <input
                type="email"
                className="w-full p-3 bg-[#111418] rounded-md border border-slate-700 mb-3"
                placeholder="Email"
                required
              />
              <textarea
                className="w-full p-3 bg-[#111418] rounded-md border border-slate-700 mb-3"
                placeholder="Message"
                rows={4}
                required
              />
              <button className="px-6 py-3 border border-gray-700 bg-brand text-white hover:border-white transition-all font-semibold rounded-md">
                Send Message
              </button>
            </form>
          ) : (
            <div className="text-green-400 mb-0 font-semibold">
              ✅ Thank you! We’ll contact you soon.
            </div>
          )}
        </div>
      </div>
      <div className="text-center text-slate-500 mt-12 text-sm">
        © {new Date().getFullYear()} VyomGarud — All rights reserved.
      </div>
    </footer>
  );
}