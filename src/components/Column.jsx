import TaskCard from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";
function Column({
  title,
  testId,
  counterTestId,
  tasks,
onDelete,
onEdit,
}) {
  const { setNodeRef, isOver } = useDroppable({
  id: testId,
});
  return (
    <div
  ref={setNodeRef}
  data-testid={testId}
  className={`bg-white/80 backdrop-blur rounded-2xl shadow-lg p-5 min-h-[550px] border border-slate-200 transition-all duration-200
${isOver ? "border-indigo-500 scale-[1.02] shadow-2xl" : ""}`}
>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">
          {title}
        </h2>

        <span
          data-testid={counterTestId}
          className="bg-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded-full"
        >
          {tasks.length}
        </span>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
         <TaskCard
  key={task.id}
  task={task}
  onDelete={onDelete}
  onEdit={onEdit}
/>
        ))}
      </div>
    </div>
  );
}

export default Column;