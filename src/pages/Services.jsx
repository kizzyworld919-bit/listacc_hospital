import ServiceCard from "../components/ServiceCard";

const Services = () => {
  const allServices = [
    { title: "Emergency", icon: "🚑", desc: "Round-the-clock critical care." },
    {
      title: "Cardiology",
      icon: "❤️",
      desc: "Heart disease prevention and surgery.",
    },
    {
      title: "Pediatrics",
      icon: "👶",
      desc: "Childhood immunizations and wellness.",
    },
    {
      title: "Laboratory",
      icon: "🔬",
      desc: "Fast and accurate diagnostic testing.",
    },
    {
      title: "Neurology",
      icon: "🧠",
      desc: "Expert care for brain and nervous system.",
    },
    {
      title: "Dental",
      icon: "🦷",
      desc: "Comprehensive oral health and hygiene.",
    },
  ];

  return (
    <div className="bg-gray-50 py-16 px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-slate-800 mb-10 text-center">
          Our Medical Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((s, index) => (
            <ServiceCard
              key={index}
              title={s.title}
              icon={s.icon}
              description={s.desc}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
