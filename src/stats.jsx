const StatsCard = (props) => {
  return (
    <div className="stats-card">
      <h1>{props.number}</h1>
      <p>{props.title}</p>
    </div>
  );
};

export default StatsCard;
