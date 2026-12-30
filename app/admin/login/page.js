"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { loginAdmin } from "@/lib/actions/adminAuth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setPending(true);
    try {
      const result = await loginAdmin(password);
      if (!result.success) {
        setError(result.error || "Something went wrong, please try again.");
        return;
      }
      router.push("/admin/orders");
      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong, please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="admin-login-wrap">
      <div className="admin-login-card">
        <Image
        src="/official-logo-no-name.svg"
        alt="Dodo Natural"
        width={64}
        height={64}
        style={{ margin: "0 auto" }}
/>
        <h1>Admin Login</h1>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-row" style={{ textAlign: "left" }}>
            <label>Password</label>
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={pending}>
            {pending ? "Logging in..." : "Log In"}
          </button>
        </form>
      </div>
    </div>
  );
}
