import { useState } from "react";

function Signup() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dob: "",
    username: "",
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    alert("Account created! (demo)");
  };

  return (
    <main className="min-h-[70vh] flex flex-col items-center py-10">
      <h1 className="text-4xl font-serif tracking-wider mb-6">YX|RA</h1>
      <form
        onSubmit={submit}
        className="w-full max-w-2xl bg-white border border-gray-300 p-6 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <input
          className="border border-gray-400 px-3 py-2"
          placeholder="First Name"
          name="firstName"
          value={form.firstName}
          onChange={update}
          required
        />
        <input
          className="border border-gray-400 px-3 py-2"
          placeholder="Last Name"
          name="lastName"
          value={form.lastName}
          onChange={update}
          required
        />
        <input
          className="border border-gray-400 px-3 py-2"
          placeholder="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={update}
          required
        />
        <input
          className="border border-gray-400 px-3 py-2"
          placeholder="+44"
          name="phone"
          value={form.phone}
          onChange={update}
        />
        <input
          className="border border-gray-400 px-3 py-2"
          placeholder="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={update}
          required
        />
        <input
          className="border border-gray-400 px-3 py-2"
          placeholder="Confirm Password"
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={update}
          required
        />
        <input
          className="border border-gray-400 px-3 py-2"
          placeholder="DOB"
          type="date"
          name="dob"
          value={form.dob}
          onChange={update}
        />
        <input
          className="border border-gray-400 px-3 py-2"
          placeholder="Username"
          name="username"
          value={form.username}
          onChange={update}
        />
        <div className="sm:col-span-2 mt-2">
          <button type="submit" className="w-full bg-black text-white py-2">
            Sign up
          </button>
        </div>
      </form>
    </main>
  );
}

export default Signup;
