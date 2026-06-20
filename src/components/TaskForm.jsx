import { useEffect } from "react";
import { useForm } from "react-hook-form";

function TaskForm({
  onSubmit,
  onClose,
  initialData,
}) {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      priority: "low",
      dueDate: "",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  const submitHandler = (data) => {
    onSubmit(data);
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8">

        <h2 className="text-xl font-bold mb-4">
          {initialData ? "Edit Task" : "Add Task"}
        </h2>

        <form
          onSubmit={handleSubmit(submitHandler)}
          className="space-y-4"
        >

          <input
            data-testid="task-title-input"
            placeholder="Task Title"
            className="w-full border p-2 rounded"
            {...register("title", { required: true })}
          />

          <textarea
            data-testid="task-description-input"
            placeholder="Description"
            className="w-full border p-2 rounded"
            {...register("description")}
          />

          <select
            data-testid="task-priority-select"
            className="w-full border p-2 rounded"
            {...register("priority")}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <input
            type="date"
            data-testid="task-duedate-input"
            className="w-full border p-2 rounded"
            {...register("dueDate")}
          />

          <div className="flex gap-2">

            <button
              type="submit"
              data-testid="task-submit-button"
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Save
            </button>

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default TaskForm;