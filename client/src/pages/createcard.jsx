import axios from "axios";
import { Authcontext } from "../context/authcontext";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

export default function CreatePage() {
  const { backendurl, setislogging } = useContext(Authcontext);

  const navigate=useNavigate();

  const [title, setTitle] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !name || !description) {
      setError("All fields are required.");
      return;
    }

    try {
      const res = await axios.post(`${backendurl}/api/create`, { title, name, description });
      const data = res.data;
      console.log("Success:", data);
      setislogging(true);

      // Clear form and error only on success
      setError("");
      setTitle('');
      setName('');
      setDescription('');
      navigate('/cards');

    } catch (error) {
      const msg = error.response?.data?.message || "Something went wrong";
      setError(msg);
    }

  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="w-96 backdrop-blur-lg bg-opacity-80 rounded-lg shadow-lg p-5 bg-black shadow-green-400 shadow-xl/70 text-white">
        <h2 className="text-2xl font-bold pb-5">Card-Create</h2>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col mb-4">
            <label htmlFor="title" className="block mb-2 text-sm font-medium">
              Title:
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
              required
            />
          </div>

          <div className="flex flex-col mb-4">
            <label htmlFor="name" className="block mb-2 text-sm font-medium">
              Name:
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
              placeholder="Write your name..."
              required
            />
          </div>

          <div className="flex flex-col mb-4">
            <label htmlFor="description" className="block mb-2 text-sm font-medium">
              Description:
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
              rows={4}
              required
            />
          </div>

          {error && <p className="text-red-500 pb-5">{error}</p>}

          <div className="flex sm:flex-row sm:items-center sm:justify-between mb-4 gap-4">
            <button
              type="submit"
              className="text-black bg-green-600 hover:bg-green-400 focus:ring-2 focus:ring-blue-300 font-medium rounded-lg text-sm py-2.5 px-5 w-full sm:w-auto"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
