import React from "react";
import { useLoaderData } from "react-router";

const TaskDetails = () => {
  const { title, category, description, deadline, budget, name } =
    useLoaderData();

  return (
    <div>
      <div className="bg-base-300 mx-10 my-20 h-screen rounded-2xl">
        <h1 className="font-extrabold mx-10 pt-10 text-4xl">{title}</h1>
        <p className="mx-10 my-4">Category : {category}</p>
        <p className="mx-10 my-4">Deadline : {deadline}</p>
        <p className="mx-10 my-4">Budget : $ {budget}</p>
        <p className="mx-10 my-4">Publisher : {name}</p>
        <p className="mx-10 my-4">Description :</p>
        <p className="mx-10 my-4">{description}</p>
      </div>
    </div>
  );
};

export default TaskDetails;
