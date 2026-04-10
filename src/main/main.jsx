import "./main.css";
import Todocontainer from './../todocontainer/todocontainer';
const Main = () => {
  return (
    <div
      className="w-[900px] h-auto p-5 bg-[32A7B9B] bg-linear-[90deg,rgba(42, 123, 155, 1) 0%, rgba(87, 199, 133, 1) 52%, rgba(237, 221, 83, 1) 100%] mx-auto mt-5 mb-4"
      id="main"
    >
      <div className="flex justify-center gap-8">
        <div>
          <h1 className="text-3xl font-semibold text-center">To-Do List</h1>
        </div>

        <div className="flex gap-4 ">
            <button className=" py-1 px-7 bg-gray-500 rounded cursor-pointer text-white active:bg-gray-400">All todo</button>
            <button className=" py-1 px-7 bg-gray-500 rounded cursor-pointer text-white active:bg-gray-400">Done</button>
            <button className=" py-1 px-7 bg-gray-500 rounded cursor-pointer text-white active:bg-gray-400">Not done</button>
        </div>
      </div>

      <Todocontainer/>
    </div>


  );
};

export default Main;
