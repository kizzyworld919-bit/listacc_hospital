const About = () => {
  return (
    <div className="py-16 px-10 max-w-5xl mx-auto">
      <section className="mb-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl font-bold text-blue-900 mb-6">Our Mission</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Since 1995, CityHospital has been committed to providing affordable,
            high-quality healthcare. Our mission is to enhance the health of our
            community through excellence in patient care and medical education.
          </p>
        </div>
        <div className="bg-blue-100 h-64 rounded-2xl flex items-center justify-center text-blue-500 text-6xl italic">
          <img src="src/assets/img/hospital.png" alt="" />
        </div>
      </section>
    <br></br>
      <section>
        <h3 className="text-3xl font-bold text-center mb-10">
          Meet Our Doctors
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {["Dr. Sarah Smith", "Dr. James Wilson", "Dr. Elena Rodriguez"].map(
            (name) => (
              <div key={name} className="text-center">
                <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4"></div>
                <h4 className="font-bold text-xl">{name}</h4>
                <p className="text-blue-600 font-medium">Senior Physician</p>
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
};

export default About;
