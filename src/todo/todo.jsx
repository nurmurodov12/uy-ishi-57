import React from "react";

const Todo = (props) => {
  const { title, complete, id } = props;


  const deleteItem = (e) => {
    const parentElement = e.target.parentElement
    parentElement.remove()
    
  }
  return (
    <div className="bg-red-300 mb-3 p-4 rounded flex justify-between items-center">
      <h2 className="">{title}</h2>
      <i className="fa-solid fa-trash cursor-pointer text-red-600" onClick={deleteItem}></i>
      {complete ? (
        
        <span className="bg-sky-500 py-2 px-5 text-white rounded-[5px]">{"Done"}</span>
      ) : (
        <span className="bg-red-500 py-2 px-5 text-white rounded-[5px]">{"Not done"}</span>
      )}
    </div>
  );
};

export default Todo;
