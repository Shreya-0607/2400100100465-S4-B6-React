// Home.jsx
export default function HomePage({ user, onLogout }) {
  const initial = user.name ? user.name[0].toUpperCase() : "U";

  const cards = [
    {
      icon: "🚀",
      title: "Quick Start",
      desc: "Jump right in with pre-built templates and guided onboarding to get you up and running in minutes.",
    },
    {
      icon: "📊",
      title: "Analytics",
      desc: "Real-time dashboards, beautiful charts, and actionable insights — all in one place.",
    },
    {
      icon: "🔒",
      title: "Secure by Default",
      desc: "Enterprise-grade encryption, role-based access, and compliance tools built into the platform.",
    },
  ];

  return (
    <div className="home-shell">
      <nav className="home-nav">
        <div className="home-nav-logo">
          Nova<span>.</span>
        </div>
        <div className="home-nav-actions">
          <div className="nav-avatar" title={user.name}>
            {initial}
          </div>
          <button className="btn-ghost" onClick={onLogout}>
            Sign out
          </button>
        </div>
      </nav>

      <div className="home-hero">
        <div className="home-hero-tag">✦ You are in</div>
        <h1>
          Hello, <em>{user.name || "there"}</em>.<br />
          What will you build today?
        </h1>
        <p>
          Your workspace is ready. Explore the features below or dive straight
          into your first project.
        </p>
        <div className="hero-cta-row">
          <button className="btn-filled">Start a Project</button>
          <button className="btn-ghost">Browse Templates</button>
        </div>
      </div>

      <div className="home-cards">
        {cards.map((c) => (
          <div className="home-card" key={c.title}>
            <div className="card-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
