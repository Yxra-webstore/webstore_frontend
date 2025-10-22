import { useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import logo from "../../assets/yxra.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    alert(`Logged in as ${email}`);
  };

  return (
    <main className="min-h-[75vh] flex flex-col items-center">
      {/* Close button to go back home */}
      <Link
        to="/"
        aria-label="Close and go home"
        className="fixed top-4 right-4 text-gray-600 hover:text-black"
      >
        <X size={22} />
      </Link>
      {/* Top brand logo */}
      <div className="mt-10 mb-10">
        <img src={logo} alt="YX|RA" className="w-[300px] sm:w-[360px] mx-auto" />
      </div>

      {/* Form */}
      <form onSubmit={onSubmit} className="w-full max-w-[620px] px-4 mx-auto">
        <div className="space-y-6">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-none border border-gray-400 bg-gray-200 px-5 py-3 text-base placeholder:text-gray-700"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full rounded-none border border-gray-400 bg-gray-200 px-5 py-3 text-base placeholder:text-gray-700"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="mt-2">
              <button type="button" className="text-[10px] underline">Forgot password</button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-none bg-black text-white py-3 text-base"
          >
            Login
          </button>
          <div>
            <span className="text-[10px]">Or </span>
            <Link to="/signup" className="text-[10px] underline">sign up</Link>
          </div>
        </div>
      </form>
    </main>
  );
}

export default Login;
