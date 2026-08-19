interface TodoItemProps {
  text: string;
  done: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

function TodoItem({ text, done, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded">
      <span
        onClick={onToggle}
        className={`cursor-pointer ${done ? "line-through text-gray-400" : "text-gray-800"}`}
      >
        {text}
      </span>
      <button
        onClick={onDelete}
        className="text-red-500 hover:text-red-700 text-sm"
      >
        Supprimer
      </button>
    </li>
  );
}

export default TodoItem;
