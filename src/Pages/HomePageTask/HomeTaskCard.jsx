import React from 'react';
import { Link } from 'react-router';

const HomeTaskCard = ({task}) => {


   const {title,category,_id} = task;

    return (
        <div>
        <div className="card bg-base-300 w-96 shadow-sm">
          <div className="card-body items-center text-center">
            <h2 className="card-title">{title}</h2>
            <p className="my-2 font-bold">Job Type : {category}</p>
            <div className="card-actions">
              <Link to={`/taskDetails/${_id}`}>
                <button className="btn btn-outline btn-accent">
                  See Details
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
};

export default HomeTaskCard;