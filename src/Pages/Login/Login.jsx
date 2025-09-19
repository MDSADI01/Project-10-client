import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import AuthContext from '../../Components/AuthContext/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {

  const {login , setUser} = useContext(AuthContext);
  const [loading,setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";
  


    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
       


        
        const email = e.target.email.value;
        const password = e.target.password.value;

        login(email,password)
        .then((result)=>{
          const user = result.user;
          setUser(user)
          toast.success('You have successfully logged in')
          navigate(from, { replace: true });
          e.target.reset();
        }
      )
      .catch((error)=>{
        toast.error(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
        
    };    
    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-2xl shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        <div className="mb-4">
          <label className="block mb-1 text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            className="w-full px-3 py-2 bg-base-300  rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-gray-700">Password</label>
          <input
            type="password"
            name="password"
            className="w-full px-3 py-2 bg-base-300  rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600  my-6 flex justify-center items-center gap-2"
          disabled={loading}
        >
           {loading && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                ></path>
              </svg>
            )}
            {loading ? "Trying to login..." : "Login"}
        </button>

        <p className='text-center'>Don't have an account? <Link to='/register'><span className='text-green-500'>Register Now</span></Link></p>
      </form>
    </div>
    );
};

export default Login;