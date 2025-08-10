import React from "react";

const Todo = ({
  id,
  title,
  description,
  mongoId,
  complete,
  deleteTodo,
  completeTodo,
}) => {
  return (
    <tr className="bg-gradient-to-r from-[#fdf4ff] via-[#f5f3ff] to-[#faf5ff] text-[#701a75] border-b border-gray-200 ">
      <th
        scope="row"
        className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
      >
        {id}
      </th>
      <td className={`px-6 py-4 ${complete ? "line-through" : ""}`}>
        <span className="font-serif font-extrabold text-sm">{title}</span>
      </td>
      <td className={`w-5/6 px-6 py-4 ${complete ? "line-through" : ""}`}>
        <span className="italic tracking-wider">{description}</span>
      </td>
      <td className="px-6 py-4">
        {complete ? (
          <span className="uppercase text-green-600 font-semibold">
            Completed
          </span>
        ) : (
          <span className="uppercase text-orange-500 font-semibold animate-pulse duration-75 ease-in-out ">
            Pending
          </span>
        )}
      </td>
      <td className="px-6 py-4 flex gap-1">
        <button
          onClick={() => deleteTodo(mongoId)}
          className="py-2 px-4 bg-red-500 text-white font-bold rounded-lg "
        >
          Remove
        </button>
        {!complete && (
          <button
            onClick={() => completeTodo(mongoId)}
            className="py-2 px-4 bg-green-500 text-white font-bold rounded-lg "
          >
            Done
          </button>
        )}
      </td>
    </tr>
  );
};

export default Todo;
