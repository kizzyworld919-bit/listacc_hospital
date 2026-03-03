const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12 px-10 mt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        <div>
          <h3 className="text-xl font-bold mb-4">CityHospital</h3>
          <p className="text-gray-400">
            Trusted medical care for your family since 1995.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact Us</h4>
          <p className="text-gray-400">123 Health Ave, Wellness City</p>
          <p className="text-gray-400">+1 (555) 000-1234</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Hours</h4>
          <p className="text-gray-400">Emergency: 24/7</p>
          <p className="text-gray-400">Outpatient: 8AM - 8PM</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
