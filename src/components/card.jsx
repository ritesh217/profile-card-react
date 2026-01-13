function ProfileCard(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} className="pfp" />

      <h2>{props.name}</h2>
      <p className="role">{props.role}</p>

      <div className="skills">
        {props.skills.map((skill, index) => (
          <span key={index} className="skill">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProfileCard;
