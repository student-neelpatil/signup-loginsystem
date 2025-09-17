import React, { useState, useContext } from "react";
import {useNavigate} from "react-router-dom"
import axios from "axios";
import { Authcontext } from "../context/authcontext";

export default function RegisterPage() {
  const { backendurl, setislogging } = useContext(Authcontext);
  const navigate= useNavigate()

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("Register"); // "Register" or "Login"
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mode === "Register" && (!name || !email || !password)) {
      setError("All fields are required.");
      return;
    }

    if (mode === "Login" && (!email || !password)) {
      setError("Email and Password are required.");
      return;
    }

    setError(""); // Clear previous errors

    try {
      const endpoint = mode === "Register" ? "register" : "login";
      const payload = mode === "Register" ? { name, email, password } : { email, password };

      const res = await axios.post(`${backendurl}/api/${endpoint}`, payload);
      const data = res.data;

      console.log("Success:", data);
      setislogging(true); // optional: update global login state

      // Clear form
      setName("");
      setEmail("");
      setPassword("");

      alert(`${mode} successful!`);

       navigate("/home");

    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong";
      setError(msg);
    }
  };

  const toggleMode = () => {
    setMode((prev) => (prev === "Login" ? "Register" : "Login"));
    setError("");
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-96 backdrop-blur-lg bg-opacity-80 rounded-lg shadow-lg p-5 bg-black shadow-green-400 text-white">
        <h2 className="text-2xl font-bold pb-5">{mode}</h2>

        <form onSubmit={handleSubmit}>
          {mode === "Register" && (
            <div className="flex flex-col mb-4">
              <label htmlFor="name" className="mb-2 text-sm font-medium">
                Your name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
                placeholder="Andrew Jackson"
                required
              />
            </div>
          )}

          <div className="flex flex-col mb-4">
            <label htmlFor="email" className="mb-2 text-sm font-medium">
              Your email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
              placeholder="andrew@mail.com"
              required
            />
          </div>

          <div className="flex flex-col mb-4">
            <label htmlFor="password" className="mb-2 text-sm font-medium">
              Your password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
              placeholder="*********"
              required
            />
          </div>

          {error && <p className="text-red-500 pb-5">{error}</p>}

          <div className="flex sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
            <button
              type="submit"
              className="text-black bg-green-600 hover:bg-green-400 focus:ring-2 focus:ring-blue-300 font-medium rounded-lg text-sm py-2.5 px-5 w-full sm:w-auto"
            >
              {mode}
            </button>

            <div className="flex items-center text-sm">
              <p>{mode === "Register" ? "Already have an account?" : "New here?"}</p>
              <button onClick={toggleMode} type="button" className="underline cursor-pointer ml-1">
                {mode === "Register" ? "Login" : "Register"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
