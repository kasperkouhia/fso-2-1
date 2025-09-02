import Part from "./Part";

function Content(props) {
  return (
    <div>
      {props.parts.map((item, index) => (
        <Part
          key={`${props.id}-${index}`}
          part={item.name}
          exercises={item.exercises}
        />
      ))}
    </div>
  );
}

export default Content;
