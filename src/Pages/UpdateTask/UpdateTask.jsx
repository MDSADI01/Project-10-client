import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";

const UpdateTask = () => {
  const { id } = useParams();
  console.log(id);
  const navigate = useNavigate();
  const [taskData, setTaskData] = useState({
    title: "",
    category: "",
    description: "",
    deadline: "",
    budget: "",
  });
  const [loading, setLoading] = useState(false);

  // Fetch task details by ID
  useEffect(() => {
    setLoading(true);
    fetch(`https://project-10-server-gamma.vercel.app/tasks/${id}`)
      .then((res) => res.json())
      .then((data) => setTaskData(data))
      .catch(() => toast.error("⚠️ Failed to load task"))
      .finally(() => setLoading(false));
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData({ ...taskData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    fetch(`https://project-10-server-gamma.vercel.app/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          toast.success("✅ Task updated successfully!");
          navigate("/myTask");
        } else {
          toast.error(data.message || "Update failed!");
        }
      })
      .catch(() => toast.error("⚠️ Something went wrong"))
      .finally(() => {
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
        <div className="w-16 h-16 border-8 border-t-8 border-gray-200 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-md rounded my-20">
      <h2 className="text-2xl font-bold mb-4">Update Task</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <input
          type="text"
          name="title"
          value={taskData.title}
          onChange={handleChange}
          placeholder="Task Title"
          className="w-full p-2 border rounded"
          required
        />
        {/* Category */}
        <select
          name="category"
          value={taskData.category}
          onChange={handleChange}
          className="w-full p-2 border rounded"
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
        <textarea
          name="description"
          value={taskData.description}
          onChange={handleChange}
          placeholder="Task Description"
          className="w-full p-2 border rounded"
          rows="4"
          required
        />
        {/* Deadline */}
        <input
          type="date"
          name="deadline"
          value={taskData.deadline}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        {/* Budget */}
        <input
          type="number"
          name="budget"
          value={taskData.budget}
          onChange={handleChange}
          placeholder="Budget"
          className="w-full p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Update Task
        </button>
      </form>
    </div>
  );
};

export default UpdateTask;
