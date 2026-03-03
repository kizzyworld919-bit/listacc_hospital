const ContactForm = () => {
  return (
    <form className="bg-white p-8 rounded-lg shadow-md max-w-lg mx-auto border border-gray-100">
      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-2">
          Full Name
        </label>
        <input
          type="text"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="John Doe"
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-2">Email</label>
        <input
          type="email"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="john@example.com"
        />
      </div>
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Message</label>
        <textarea
          className="w-full p-3 border rounded-lg h-32 focus:ring-2 focus:ring-blue-400 outline-none"
          placeholder="How can we help?"
        ></textarea>
      </div>
      <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition">
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
