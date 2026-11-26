import "./hero-section.css";
import { heroData } from "./hero-data";

const HeroSection = (props) => {
  return (
    <div className="hero">
      <nav className="hero_navbar">
        <div className="hero_logo">
          <h3>APTITUDE GURU HEMCHANDAR</h3>
        </div>

        <div className="hero_nav_links">
          {props.data.navbar.map((item, index) => {
            return <div key={index}>{item}</div>;
          })}
        </div>
      </nav>

      <div className="hero_content">
        <h1>{props.data.title}</h1>

        <h2>
          {props.data.subtitle}
          <br />
          <span>{props.data.highlightText}</span>
        </h2>

        <p>{props.data.description}</p>

        <div className="hero_buttons">
          {props.data.buttons.map((item, index) => {
            return (
              <button
                key={index}
                className={index === 0 ? "button_one" : "button_two"}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
