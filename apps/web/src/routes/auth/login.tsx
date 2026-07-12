import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
<<<<<<< HEAD

export const Route = createFileRoute("/auth/login")({
  component: LoginPage,
});

function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Client-side validation
    if (!email.trim()) {
      setError("Email is required");
      setIsLoading(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      setIsLoading(false);
      return;
    }
    if (!password) {
      setError("Password is required");
      setIsLoading(false);
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Login failed");
      }
      const data = await res.json();
      localStorage.setItem("briefmate_token", data.token);
      router.navigate({ to: "/dashboard" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            BriefMate
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">Welcome back</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Log in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="label">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>

          <div>
            <label htmlFor="password" className="label">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn-primary w-full">
            {isLoading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?{" "}
          <Link to="/auth/signup" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
=======
export const Route = createFileRoute("/auth/login")({ component: LoginPage });
function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState(""); const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setIsLoading(true);
    if (!email.trim()) { setError("Email is required"); setIsLoading(false); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Enter a valid email"); setIsLoading(false); return; }
    if (!password || password.length < 8) { setError("Password must be at least 8 characters"); setIsLoading(false); return; }
    try {
      const res = await fetch("/api/auth/login", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email,password}) });
      if (!res.ok) { const d=await res.json(); throw new Error(d.message||"Login failed"); }
      const data=await res.json(); localStorage.setItem("briefmate_token",data.token); router.navigate({to:"/dashboard"});
    } catch(err) { setError(err instanceof Error?err.message:"Something went wrong"); } finally { setIsLoading(false); }
  };
  return <div className="flex min-h-dvh items-center justify-center px-6"><div className="w-full max-w-sm">
    <div className="text-center mb-8"><Link to="/" className="text-2xl font-bold text-indigo-600">BriefMate</Link><h1 className="mt-4 text-2xl font-bold text-gray-900">Welcome back</h1><p className="mt-1 text-sm text-gray-600">Log in to your account</p></div>
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error&&<div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</div>}
      <div><label htmlFor="email" className="label">Email</label><input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} className="input-field" placeholder="you@example.com" autoComplete="email" /></div>
      <div><label htmlFor="password" className="label">Password</label><input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} className="input-field" placeholder="Enter your password" autoComplete="current-password" /></div>
      <button type="submit" disabled={isLoading} className="btn-primary w-full">{isLoading?"Logging in...":"Log in"}</button>
    </form>
    <p className="mt-6 text-center text-sm text-gray-600">Don't have an account? <Link to="/auth/signup" className="font-medium text-indigo-600 hover:text-indigo-500">Sign up</Link></p>
  </div></div>;
}
>>>>>>> origin/feat/frontend-scaffold
