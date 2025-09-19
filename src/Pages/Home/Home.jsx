import React, { useContext } from "react";
import Banner from "../../Components/Banner/Banner";
import Company from "../../Components/Company/Company";
import PopularService from "../../Components/PopularService/PopularService";
import HomePageTask from "../HomePageTask/HomePageTask";
import ThemeContext from "../../Components/ThemeContext/ThemeContext";
import { Fade } from "react-awesome-reveal";




const Home = () => {
  const {  theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div>
      <div className="text-center my-10">
      <button onClick={toggleTheme}>
      {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
    </button>
      </div>
      <div>
      <Fade damping={0.3} cascade={true} triggerOnce >
      <Banner></Banner>
      <HomePageTask></HomePageTask>
      <Company></Company>
      <PopularService></PopularService>
      </Fade>
      </div>
    </div>
  );
};

export default Home;
