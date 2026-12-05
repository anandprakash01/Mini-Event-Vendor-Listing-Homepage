import {useState, useEffect} from "react";
import {Link, useSearchParams} from "react-router-dom";
import {ArrowLeft, User, Store, CheckCircle2} from "lucide-react";

const LoginPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRole = searchParams.get("role") === "vendor" ? "vendor" : "customer";

  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const paramRole = searchParams.get("role");
    if (paramRole === "vendor" || paramRole === "customer") {
      setRole(paramRole);
    }
  }, [searchParams]);

  const handleRoleSwitch = nextRole => {
    setRole(nextRole);
    setSearchParams({role: nextRole});
    setSubmitted(false);
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto">
        {/* Back to Home */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:text-maroon-dark mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Homepage
        </Link>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200/80 overflow-hidden">
          {/* Top Brand Header */}
          <div className="bg-maroon text-white px-6 py-6 text-center">
            <h1 className="font-serif text-3xl font-bold">HarEvent</h1>
            <p className="mt-1 text-xs text-amber-200/90 uppercase tracking-widest">
              {role === "vendor" ? "Vendor Partner Portal" : "Customer Account"}
            </p>
          </div>

          {/* Role Switcher Tabs */}
          <div className="grid grid-cols-2 border-b border-gray-200 bg-gray-50">
            <button
              type="button"
              onClick={() => handleRoleSwitch("customer")}
              className={`flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-colors cursor-pointer ${
                role === "customer"
                  ? "bg-white text-maroon border-b-2 border-maroon"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <User className="w-4 h-4" />
              Customer
            </button>
            <button
              type="button"
              onClick={() => handleRoleSwitch("vendor")}
              className={`flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-colors cursor-pointer ${
                role === "vendor"
                  ? "bg-white text-maroon border-b-2 border-maroon"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <Store className="w-4 h-4" />
              Vendor
            </button>
          </div>

          {/* Form Body */}
          <div className="p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h2 className="font-serif text-2xl font-bold text-gray-900">
                  Welcome Back!
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Logged in as a{" "}
                  <span className="font-semibold capitalize text-maroon">{role}</span> (
                  {email}).
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Demo login form — full authentication is not enabled.
                </p>
                <Link
                  to="/"
                  className="mt-6 inline-block w-full py-2.5 rounded-lg bg-maroon hover:bg-maroon-dark text-white text-sm font-semibold transition-colors"
                >
                  Continue to Homepage
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-gray-900">
                    Login as {role === "vendor" ? "Vendor" : "Customer"}
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    {role === "vendor"
                      ? "Manage your listings, leads, and event packages."
                      : "Shortlist vendors, compare quotes, and plan your event."}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder={
                      role === "vendor" ? "business@example.com" : "you@example.com"
                    }
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-maroon focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 focus:border-maroon focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-maroon hover:bg-maroon-dark text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Sign In as {role === "vendor" ? "Vendor" : "Customer"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
