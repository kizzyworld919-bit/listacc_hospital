import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <header className="bg-blue-50 py-20 px-10 flex flex-col items-center text-center">
      <h2 className="text-5xl font-extrabold text-slate-800 mb-4">
        Your Health is Our Priority
      </h2>
      <p className="text-lg text-slate-600 max-w-2xl mb-8">
        Providing world-class healthcare with cutting-edge technology and a
        compassionate team of experts.
      </p>
      <Link
        to="/contact"
        className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg"
      >
        Book an Appointment
      </Link>
    </header>
  );
};

export default Hero;
