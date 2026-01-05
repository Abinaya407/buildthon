"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      router.push("/login");
    }, 3000);
  }, [router]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>You are logged out</h2>

      <p>
        <Link href="/login">Go to Login</Link>
      </p>

      <p>
        <Link href="/">Back to Home</Link>
      </p>
    </div>
  );
}
