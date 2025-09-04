export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6">
      <div className="max-w-2xl w-full bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          Contact Us
        </h1>

        {/* Contact Info */}
        <div className="mb-6 text-gray-700 space-y-2 text-center">
          <p>📧 Email: support@parselwala.com</p>
          <p>📞 Phone: +91 9022167198</p>
          <p>📍 Address: Karad, India</p>
        </div>

        {/* Contact Form */}
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-purple-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-purple-300"
          />
          <textarea
            rows={4}
            placeholder="Your Message"
            className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-purple-300"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
