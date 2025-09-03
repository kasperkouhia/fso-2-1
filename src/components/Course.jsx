import Header from "./Header";
import Content from "./Content";

function Course(props) {
  return (
    <div className="[&>*:not(:last-child)]:mb-2">
      <Header heading={props.course.name} />
      <Content parts={props.course.parts} id={props.course.id} />
    </div>
  );
}

export default Course;
