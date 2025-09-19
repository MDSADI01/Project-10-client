import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import AuthContext from "../../Components/AuthContext/AuthContext";
import "./AddCSS.css";

const AddTask = () => {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);

  const [taskData, setTaskData] = useState({
    title: "",
    category: "",
    description: "",
    deadline: "",
    budget: "",
    email: user?.email || "",
    name: user?.displayName || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData({ ...taskData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    fetch("https://project-10-server-gamma.vercel.app/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(taskData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to add task");
        }
        return res.json();
      })
      .then((data) => {
        if (data.insertedId) {
          toast.success("Task added successfully!");
          // Reset form
          setTaskData({
            title: "",
            category: "",
            description: "",
            deadline: "",
            budget: "",
            email: user?.email || "",
            name: user?.displayName || "",
          });
        } else {
          toast.error("❌ Failed to add task.");
        }
      })
      .catch(() => {
        toast.error("⚠️ Something went wrong!");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
        <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-24 w-24"></div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-lg my-20">
      <h2 className="text-2xl font-bold mb-4">Add New Task</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Task Title */}
        <legend className="font-bold my-2">Title</legend>
        <input
          type="text"
          name="title"
          value={taskData.title}
          onChange={handleChange}
          placeholder="Task Title"
          className="w-full p-2 bg-base-300 rounded"
          required
        />

        {/* Category Dropdown */}
        <legend className="font-bold my-2">Category</legend>
        <select
          name="category"
          value={taskData.category}
          onChange={handleChange}
          className="w-full p-2 bg-base-300 rounded"
          required
        >
          <option value="">Select Category</option>
          <option value="Web Development">Web Development</option>
          <option value="Graphics Design">Graphics Design</option>
          <option value="Writing">Writing</option>
          <option value="Marketing">Marketing</option>
          <option value="SEO">SEO</option>
          <option value="App">App Development</option>
        </select>

        {/* Description */}
        <legend className="font-bold my-2">Description</legend>
        <textarea
          name="description"
          value={taskData.description}
          onChange={handleChange}
          placeholder="Task Description"
          className="w-full p-2 bg-base-300 rounded"
          rows="4"
          required
        ></textarea>

        {/* Deadline */}
        <legend className="font-bold my-2">Deadline</legend>
        <input
          type="date"
          name="deadline"
          value={taskData.deadline}
          onChange={handleChange}
          className="w-full p-2 bg-base-300 rounded"
          required
        />

        {/* Budget */}
        <legend className="font-bold my-2">Budget</legend>
        <input
          type="number"
          name="budget"
          value={taskData.budget}
          onChange={handleChange}
          placeholder="Budget"
          className="w-full p-2 bg-base-300 rounded"
          required
        />

        {/* User Email (Read Only) */}
        <legend className="font-bold my-2">Publisher Email</legend>
        <input
          type="email"
          value={taskData.email}
          readOnly
          className="w-full p-2 bg-base-300 rounded "
        />

        {/* User Name (Read Only) */}
        <legend className="font-bold my-2">Publisher</legend>
        <input
          type="text"
          value={taskData.name}
          readOnly
          className="w-full p-2 bg-base-300 rounded "
        />

        {/* Add Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default AddTask;
