import React, { useEffect, useState } from "react";
import SingleTaskCard from "../SingleTaskCard/SingleTaskCard";

const BrowseTask = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("https://project-10-server-gamma.vercel.app/tasks")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
      });
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 place-items-center my-6 space-y-8">
      {tasks.map((task) => (
        <SingleTaskCard key={task.id} task={task}></SingleTaskCard>
      ))}
    </div>
  );
};

export default BrowseTask;
