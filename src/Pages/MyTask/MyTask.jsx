import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../../Components/AuthContext/AuthContext";
import Swal from "sweetalert2";
import { Link } from "react-router";

const MyTask = () => {
  const { user } = useContext(AuthContext);

  const [myTask, setMyTask] = useState([]);

  useEffect(() => {
    if (!user?.email) return;
    fetch(`https://project-10-server-gamma.vercel.app/myTask/${user.email}`)
      .then((res) => res.json())
      .then((data) => setMyTask(data));
  }, [user?.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://project-10-server-gamma.vercel.app/tasks/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then(() => {
            setMyTask(myTask.filter((t) => t._id !== id));
            Swal.fire("Deleted!", "Your task has been deleted.", "success");
          })
          .catch((err) => console.log(err));
      }
    });
  };

  return (
    <div className="grid grid-cols-3 place-items-center my-10">
      {myTask.length === 0 ? (
        <p className="text-4xl font-bold text-center">No Task posted yet.</p>
      ) : (
        myTask.map((task) => (
          <div key={task._id}>
            <div className="card w-96 bg-base-100 card-xl shadow-sm">
              <div className="card-body">
                <h2 className="card-title">{task.title}</h2>
                <p className="font-bold my-3">Category : {task.category}</p>
                <div className="card-actions">
                  <Link to={`/updateTask/${task._id}`}>
                    <button className="btn btn-outline btn-accent">
                      Update
                    </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(task._id)}
                    className="btn btn-outline btn-error"
                  >
                    Delete
                  </button>
                  <button className="btn btn-outline btn-info">Bids</button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyTask;
