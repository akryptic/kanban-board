export function validateTask(taskData) {
  const result = {
    ok: true,
    err: {
      title: "",
      content: "",
      priority: "",
    },
  };

  if (!taskData.title.trim()) {
    result.ok = false;
    result.err.title = "Title must not be empty!";
  }

  if (!taskData.content.trim()) {
    result.ok = false;
    result.err.content = "Content must not be empty!";
  }

  if (!["high", "medium", "low"].includes(taskData.priority.trim())) {
    result.ok = false;
    result.err.priority = "Invalid Priority";
  }

  return result;
}
