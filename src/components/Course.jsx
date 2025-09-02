import Header from "./Header";
import Content from "./Content";
import Total from "./Total";

function Course(props) {
  return (
    <div className="m-4 flex flex-col gap-2">
      <Header heading={props.course.name} />
      <Content parts={props.course.parts} id={props.course.id} />
      <Total parts={props.course.parts} />
    </div>
  );
}

export default Course;
