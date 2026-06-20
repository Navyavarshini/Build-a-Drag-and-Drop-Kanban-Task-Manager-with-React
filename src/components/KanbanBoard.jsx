import Column from "./Column";

function KanbanBoard({  tasks,
  onDelete, onEdit }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

      <Column
  title="To Do"
  testId="column-todo"
  counterTestId="column-counter-todo"
  tasks={tasks.todo}
  onDelete={onDelete}
  onEdit={onEdit}
/>

      <Column
  title="In Progress"
  testId="column-in-progress"
  counterTestId="column-counter-in-progress"
  tasks={tasks["in-progress"]}
  onDelete={onDelete}
  onEdit={onEdit}
/>

      <Column
  title="Done"
  testId="column-done"
  counterTestId="column-counter-done"
  tasks={tasks.done}
  onDelete={onDelete}
  onEdit={onEdit}
/>

    </div>
  );
}

export default KanbanBoard;