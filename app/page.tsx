


import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "#0f172a",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <Link
        href="/assessment"
        style={{
          textDecoration: "none",
        }}
      >
        <h2
          style={{
            color: "white",
            fontSize: "clamp(24px, 6vw, 40px)",
            lineHeight: "1.3",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Click here to watch simple animation
        </h2>
      </Link>
    </div>
  );
}