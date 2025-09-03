function Part(props) {
  return (
    <tr className="[&>*]:p-2">
      <th className="bg-indigo-300 text-left">{props.part}</th>
      <td className="bg-indigo-200 text-right">{props.exercises} exercises</td>
    </tr>
  );
}

export default Part;
