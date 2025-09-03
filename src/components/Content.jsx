import Part from "./Part";

function Content(props) {
  const total = props.parts.reduce((total, part) => total + part.exercises, 0);

  return (
    <table>
      <tbody>
        {props.parts.map((item, index) => (
          <Part
            key={`${props.id}-${index}`}
            part={item.name}
            exercises={item.exercises}
          />
        ))}
        <tr className="[&>*]:p-2">
          <td className="bg-zinc-200">Total number of exercises:</td>
          <td className="bg-zinc-100">{total}</td>
        </tr>
      </tbody>
    </table>
  );
}

export default Content;
