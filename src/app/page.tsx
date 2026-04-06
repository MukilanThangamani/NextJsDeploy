export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      gap: "2rem",
    }}>
      <div style={{
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "3rem",
        maxWidth: "600px",
        width: "100%",
        background: "var(--surface)",
        textAlign: "center",
      }}>
        <div style={{ color: "var(--accent)", fontSize: "2.5rem", marginBottom: "1rem" }}>⬡</div>
        <h1 style={{ fontSize: "1.8rem", letterSpacing: "-0.02em", marginBottom: "0.5rem" }}>
          nextjs-ec2-deploy
        </h1>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "2rem" }}>
          Dockerized · GitHub Actions · EC2 · Nginx
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          textAlign: "left",
        }}>
          {[
            { label: "Docker", status: "ready", icon: "🐳" },
            { label: "GitHub Actions", status: "ready", icon: "⚙️" },
            { label: "EC2 Deploy", status: "ready", icon: "☁️" },
            { label: "Nginx Proxy", status: "ready", icon: "🔁" },
          ].map((item) => (
            <div key={item.label} style={{
              padding: "1rem",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}>
              <span>{item.icon}</span>
              <div>
                <div style={{ fontSize: "0.85rem", fontWeight: 600 }}>{item.label}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--accent)" }}>● {item.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p style={{ color: "var(--muted)", fontSize: "0.75rem" }}>
        ENV: {process.env.NODE_ENV} · PORT: 3000
      </p>
    </main>
  );
}
