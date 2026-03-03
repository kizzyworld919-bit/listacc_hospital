import StatsCard from "../components/StatsCard";

const AdminOverview = () => {
  
  const hospitalStats = [
    {
      title: "Total Patients",
      count: "1,250",
      icon: "👤",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Active Doctors",
      count: "48",
      icon: "👨‍⚕️",
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Nurses on Duty",
      count: "112",
      icon: "👩‍⚕️",
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "New Diagnosis",
      count: "24",
      icon: "📝",
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-700 mb-6">
        Dashboard Overview
      </h2>

     
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {hospitalStats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            count={stat.count}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

     
      <div className="mt-10 p-6 bg-gray-50 rounded-xl border border-dashed border-gray-300 text-center text-gray-500">
        Recent Activity and Charts will be displayed here.
      </div>
    </div>
  );
};

export default AdminOverview;
