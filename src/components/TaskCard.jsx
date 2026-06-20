
import { useDraggable } from "@dnd-kit/core";
function TaskCard({
  task,
  onDelete,
  onEdit,
}) {
  const {
  attributes,
  listeners,
  setNodeRef,
  transform,
} = useDraggable({
  id: task.id,
});

const style = transform
  ? {
      transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    }
  : undefined;
  return (
   <div
  ref={setNodeRef}
  style={style}
  {...listeners}
  {...attributes}
  data-testid={`task-card-${task.id}`}
  className="bg-white border border-slate-200 rounded-2xl p-4 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-move"
>
      <div className="flex justify-between items-start">

       <div className="flex items-center gap-2">
 <h3 className="font-bold text-lg text-slate-800">
  {task.title}
</h3>

</div>
        <div className="flex gap-2">

          <button
  data-testid="edit-task-button"
  onPointerDown={(e) => e.stopPropagation()}
  onClick={(e) => {
    e.stopPropagation();
    onEdit(task);
  }}
  className="bg-amber-500 hover:bg-amber-600 transition text-white px-3 py-1 rounded-lg text-sm font-medium"
>
  Edit
</button>

        <button
  data-testid="delete-task-button"
  onPointerDown={(e) => e.stopPropagation()}
  onClick={(e) => {
    e.stopPropagation();
    onDelete(task.id);
  }}
 className="bg-rose-500 hover:bg-rose-600 transition text-white px-3 py-1 rounded-lg text-sm font-medium"
>
  Delete
</button>

        </div>
      </div>

      <p className="text-gray-600 mt-2">
        {task.description}
      </p>

      <div className="mt-3">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold
${
task.priority === "high"
? "bg-red-100 text-red-700"
: task.priority === "medium"
? "bg-yellow-100 text-yellow-700"
: "bg-green-100 text-green-700"
}`}>
          {task.priority}
        </span>
      </div>

      {task.dueDate && (
        <p className="text-xs mt-2 text-gray-500">
          Due: {task.dueDate}
        </p>
      )}
    </div>
  );
}

export default TaskCard;