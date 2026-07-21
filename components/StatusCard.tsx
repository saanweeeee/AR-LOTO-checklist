interface Props {
  title: string;
  value: string;
}

export default function StatusCard({
  title,
  value,
}: Props) {
  return (
    <div
      style={{
        background: "#1e293b",
        padding: 20,
        borderRadius: 16,
        color: "white",
      }}
    >
      <p
        style={{
          color: "#94a3b8",
          marginBottom: 10,
        }}
      >
        {title}
      </p>

      <h3>{value}</h3>
    </div>
  );
}