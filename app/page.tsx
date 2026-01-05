import Link from "next/link";

export default function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Welcome to My App</h1>
        <p style={styles.subtitle}>
          Please login or create an account to continue
        </p>

        <div style={styles.buttonGroup}>
          <Link href="/login">
            <button style={styles.loginBtn}>Login</button>
          </Link>

          <Link href="/register">
            <button style={styles.registerBtn}>Register</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    width: "100%",
    maxWidth: "380px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  },
  title: {
    marginBottom: "10px",
    fontSize: "28px",
    color: "#333"
  },
  subtitle: {
    marginBottom: "30px",
    color: "#666"
  },
  buttonGroup: {
    display: "flex",
    gap: "15px",
    justifyContent: "center"
  },
  loginBtn: {
    padding: "10px 24px",
    borderRadius: "6px",
    border: "none",
    background: "#667eea",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer"
  },
  registerBtn: {
    padding: "10px 24px",
    borderRadius: "6px",
    border: "none",
    background: "#764ba2",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer"
  }
};
