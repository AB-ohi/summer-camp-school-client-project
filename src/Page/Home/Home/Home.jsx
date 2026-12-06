import Banner from "../Banner/Banner";
import Benefits from "../Benefits/Benefits";
import PopularInstructors from "../PopularInstructors/PopularInstructors";
import TopClass from "../TopClass/TopClass";
import "./Home.css";

const Home = () => {
    return (
        <main className="home-page">
            <Banner></Banner>
            <div className="home-content">
                <TopClass></TopClass>
                <PopularInstructors></PopularInstructors>
                <Benefits></Benefits>
            </div>
        </main>
    );
};

export default Home;
