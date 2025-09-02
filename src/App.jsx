import Course from "./components/Course";

function App() {
  const course = {
    id: 1,
    name: "Half Stack application development",
    parts: [
      {
        name: "Fundamentals of React",
        exercises: 10,
        id: 1,
      },
      {
        name: "Using props to pass data",
        exercises: 7,
        id: 2,
      },
      {
        name: "State of a component",
        exercises: 14,
        id: 3,
      },
    ],
  };

  return <Course course={course} />;

  // return (
  //   <div className="m-4 flex flex-col gap-2">
  //     <Header course={course} />
  //     <main className="flex flex-col gap-2">
  //       <Content course={course} />
  //       <Total course={course} />
  //     </main>
  //   </div>
  // );
}

export default App;
