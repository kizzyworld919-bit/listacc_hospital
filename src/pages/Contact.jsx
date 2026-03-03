import ContactForm from "../components/ContactForm";

const Contact = () => {
  return (
    <div className="py-16 px-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="text-4xl font-bold text-slate-800 mb-6">Get In Touch</h2>
        <p className="text-gray-600 mb-8">
          Have questions? Our team is available 24/7 for emergency inquiries.
        </p>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="text-2xl">📍</span>
            <p className="text-gray-700 font-medium">
              123 Health Ave, Wellness City, NY 10001
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-2xl">📞</span>
            <p className="text-gray-700 font-medium">+1 (555) 000-1234</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-2xl">✉️</span>
            <p className="text-gray-700 font-medium">
              contact@cityhospital.com
            </p>
          </div>
        </div>

        {/* Mock Map Placeholder */}
        <div className="mt-10 bg-gray-200 w-full h-48 rounded-lg flex items-center justify-center text-gray-500 font-bold">
          [Google Map Embed Placeholder]
        </div>
      </div>

      <div className="bg-blue-50 p-8 rounded-2xl">
        <h3 className="text-2xl font-bold text-center mb-6">Send a Message</h3>
        <ContactForm />
      </div>
    </div>
  );
};

export default Contact;
