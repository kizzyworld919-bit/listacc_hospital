import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main>
      <Hero />
      <section className="py-20 px-10 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800">
            Our Key Specialties
          </h2>
          <p className="text-gray-600 mt-2">
            Providing top-tier care across various departments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ServiceCard
            title="Emergency Care"
            icon="🚑"
            description="Immediate medical attention 24/7 for life-threatening conditions."
          />
          <ServiceCard
            title="Cardiology"
            icon="❤️"
            description="Comprehensive heart health screenings and advanced treatments."
          />
          <ServiceCard
            title="Pediatrics"
            icon="👶"
            description="Gentle and specialized healthcare for infants, children, and teens."
          />
        </div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="text-blue-600 font-semibold hover:underline"
          >
            View All Services →
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
