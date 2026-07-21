interface Props {
  equipment: string;
  tasks: string[];
}

export default function ChecklistPanel({
  equipment,
  tasks,
}: Props) {
  return (
    <div
      style={{
        background: "#1e293b",
        color: "white",
        borderRadius: 16,
        padding: 20,
      }}
    >
      <h2>LOTO Dashboard</h2>

      <p>
        Equipment:
        {" "}
        {equipment}
      </p>

      <hr />

      {tasks.map((task) => (
        <div
          key={task}
          style={{
            marginBottom: 10,
          }}
        >
          ☐ {task}
        </div>
      ))}
    </div>
  );
}