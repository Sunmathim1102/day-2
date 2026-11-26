import "./learners-section.css";

const LearnersSection = (props) => {
  return (
    <div className="learners_section">
      <div className="learners_box">
        <h1>{props.data.title}</h1>

        <p>{props.data.description}</p>
      </div>
    </div>
  );
};

export default LearnersSection;
