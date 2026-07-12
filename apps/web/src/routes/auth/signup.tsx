import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState } from "react";
<<<<<<< HEAD

export const Route = createFileRoute("/auth/signup")({
  component: SignupPage,
});

function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Client-side validation
    if (!name.trim()) {
      setError("Name is required");
      setIsLoading(false);
      return;
    }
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
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Sign up failed");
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
          <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">Create your account</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Start getting AI-powered meeting summaries
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {error && (
            <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="name" className="label">Full name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
              placeholder="Jane Smith"
              autoComplete="name"
            />
          </div>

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
              placeholder="At least 8 characters"
              autoComplete="new-password"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="label">Confirm password</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="input-field"
              placeholder="Repeat your password"
              autoComplete="new-password"
            />
          </div>

          <button type="submit" disabled={isLoading} className="btn-primary w-full">
            {isLoading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link to="/auth/login" className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
=======
export const Route = createFileRoute("/auth/signup")({ component: SignupPage });
function SignupPage() {
  const router = useRouter();
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [confirmPassword,setConfirmPassword]=useState(""); const [error,setError]=useState(""); const [isLoading,setIsLoading]=useState(false);
  const handleSubmit=async(e:React.FormEvent)=>{
    e.preventDefault(); setError(""); setIsLoading(true);
    if(!name.trim()){setError("Name is required");setIsLoading(false);return}
    if(!email.trim()){setError("Email is required");setIsLoading(false);return}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setError("Enter a valid email");setIsLoading(false);return}
    if(!password||password.length<8){setError("Password must be at least 8 characters");setIsLoading(false);return}
    if(password!==confirmPassword){setError("Passwords do not match");setIsLoading(false);return}
    try {
      const res=await fetch("/api/auth/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,password})});
      if(!res.ok){const d=await res.json();throw new Error(d.message||"Sign up failed")}
      const data=await res.json();localStorage.setItem("briefmate_token",data.token);router.navigate({to:"/dashboard"});
    }catch(err){setError(err instanceof Error?err.message:"Something went wrong")}finally{setIsLoading(false)}
  };
  return <div className="flex min-h-dvh items-center justify-center px-6"><div className="w-full max-w-sm">
    <div className="text-center mb-8"><Link to="/" className="text-2xl font-bold text-indigo-600">BriefMate</Link><h1 className="mt-4 text-2xl font-bold text-gray-900">Create your account</h1><p className="mt-1 text-sm text-gray-600">Start getting AI-powered meeting summaries</p></div>
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error&&<div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</div>}
      <div><label htmlFor="name" className="label">Full name</label><input id="name" type="text" value={name} onChange={e=>setName(e.target.value)} className="input-field" placeholder="Jane Smith" autoComplete="name" /></div>
      <div><label htmlFor="email" className="label">Email</label><input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} className="input-field" placeholder="you@example.com" autoComplete="email" /></div>
      <div><label htmlFor="password" className="label">Password</label><input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} className="input-field" placeholder="At least 8 characters" autoComplete="new-password" /></div>
      <div><label htmlFor="confirmPassword" className="label">Confirm password</label><input id="confirmPassword" type="password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} className="input-field" placeholder="Repeat your password" autoComplete="new-password" /></div>
      <button type="submit" disabled={isLoading} className="btn-primary w-full">{isLoading?"Creating account...":"Create account"}</button>
    </form>
    <p className="mt-6 text-center text-sm text-gray-600">Already have an account? <Link to="/auth/login" className="font-medium text-indigo-600 hover:text-indigo-500">Log in</Link></p>
  </div></div>;
}
>>>>>>> origin/feat/frontend-scaffold
