function Stats() {
  const stats = [
    { number: 232, label: "Clients" },
    { number: 521, label: "Projects" },
    { number: 1453, label: "Hours Of Support" },
    { number: 32, label: "Workers" },
  ];

  return (
    <section id="stats" className="stats section">
      <div className="container section-title">
        <h2>Facts</h2>
        <p>Those are fake numbers and stats, it just for design.</p>
      </div>

      <div className="container">
        <div className="row gy-4">
          {stats.map((stat) => (
            <div className="col-lg-3 col-md-6" key={stat.label}>
              <div className="stats-item text-center w-100 h-100">
                <span className="counter">{stat.number}</span>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;