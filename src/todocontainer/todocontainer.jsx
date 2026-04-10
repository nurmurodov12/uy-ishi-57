import { useState } from "react";
import Todo from "../todo/todo";

const Todocontainer = () => {
  const [todoTalk, setTodoTalk] = useState([
    {
      id: 1,
      title: "Present Perfect Learn",
      complete: true,
    },

    {
      id: 2,
      title: "Hook learn in the JavaScript",
      complete: true,
    },

    {
      id: 3,
      title: "I will learn the TypeScript after a month",
      complete: false,
    },

    {
      id: 4,
      title: "Next.js learn after two months later",
      complete: false,
    },

    {
      id: 5,
      title: "Something is do tomorrow",
      complete: false,
    },
    {
      id: 6,
      title: "Every day write code sex hours",
      complete: true,
    },
    {
      id: 7,
      title: "Squid game movei end",
      complete: false,
    },
  ]);

  const [handleInfo, setHandleInfo] = useState({
    id: "",
    title: "",
    complete: "",
  });

  const todoNumber = todoTalk.length;

  const handleChange = (e) => {
    let key = [e.target.name];
    let value = e.target.value;
    if (e.target.name === "complete") {
      if (value === "done") {
        value = true;
      } else if (value === "not done") {
        value = false;
      }
    }
    setHandleInfo({ ...handleInfo, [key]: value });
  };

  const submitHandle = (e) => {
    e.preventDefault();
    setTodoTalk([...todoTalk, handleInfo]);
    e.target.reset();
  };

  return (
    <div className="w-[100%] h-auto bg-blue-500 mt-[80px] p-5.5 rounded">
      {todoTalk.map((val) => {
        return (
          <Todo
            key={val.title}
            title={val.title}
            complete={val.complete}
            id={val.id}
          />
        );
      })}

      {
        <h1 className="text-2xl mt-[20px]">
          All tasks number{" "}
          <span className="text-gray-800 bg-green-400 px-2">{todoNumber}</span>
        </h1>
      }
      <form
        className="w-[500px] h-[auto] bg-amber-100 p-2 mt-11 py-10 px-2.5 mx-auto"
        onSubmit={submitHandle}
      >
        <input
          type="text"
          name="title"
          placeholder="Enter title for task"
          className="w-[100%] p-3 border-2 outline-0 rounded bg-amber-300"
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <input
          type="text"
          name="complete"
          placeholder="Task is done or not done"
          className="w-[100%] p-3 border-2 outline-0 rounded bg-amber-300"
          onChange={handleChange}
        />
        <button className="p-4 border mt-2 w-[100%] rounded cursor-pointer">
          Add to todo task
        </button>
      </form>
    </div>
  );
};

export default Todocontainer;
