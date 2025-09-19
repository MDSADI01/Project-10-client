import React, { useEffect, useState } from "react";
import HomeTaskCard from "./HomeTaskCard";

const HomePageTask = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("https://project-10-server-gamma.vercel.app/homeTask")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
      });
  }, []);

  return (
    <div className="my-10">
      <h1 className="text-4xl font-extrabold text-center my-6">Recent Task</h1>

      <div className="grid grid-cols-3 place-items-center space-y-4">
        {tasks.map((task) => (
          <HomeTaskCard key={task._id} task={task}></HomeTaskCard>
        ))}
      </div>
    </div>
  );
};

export default HomePageTask;
