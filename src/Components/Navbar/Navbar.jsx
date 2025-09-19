import React, { useContext } from "react";
import { Link, Navigate, NavLink, useNavigate } from "react-router";
import AuthContext from "../AuthContext/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {

  const{user,logOut} = useContext(AuthContext);

  const navigate = useNavigate();


  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logged out successfully ✅");
        navigate("/login")
      })
      .catch((error) => {
        toast.error(error.message || "Logout failed ❌");
      });
  };


  return (
    <div>
      <div className="navbar bg-base-300 p-2">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink>Home</NavLink>
              </li>

              <li>
                <NavLink to="/addTask">Add Task</NavLink>
              </li>
              <li>
                <NavLink to="/browseTask">Browse Task</NavLink>
              </li>
              <li>
                <NavLink to="/myTask">Posted Task</NavLink>
              </li>
            </ul>
          </div>
          <Link to="/">
          <a className="btn btn-ghost text-xl">
            <img
              className="w-25 "
              src="https://i.postimg.cc/Ghg9HXfw/Chat-GPT-Image-Sep-11-2025-06-08-58-PM.png"
            />
            <span className="hidden md:block">JobHunt </span>
          </a>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <NavLink>Home</NavLink>
            </li>

            <li>
              <NavLink to="/addTask">Add Task</NavLink>
            </li>
            <li>
              <NavLink to="/browseTask">Browse Task</NavLink>
            </li>
            <li>
              <NavLink to="/myTask">Posted Task</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
         {
          user ? 
          (<button onClick={handleLogout} className="btn btn-outline btn-info mr-4">Log Out</button>)
          :
          (<>
           <NavLink to='/login'>
            <button className="btn btn-outline btn-info mr-4">Login</button>
          </NavLink>
          <NavLink to='/register'>
            <button  className="btn btn-outline btn-accent mr-8">
              Register
            </button>
          </NavLink>
          </>)
         }
          
            
          
        </div>
      </div>
    </div>
  );
};

export default Navbar;
