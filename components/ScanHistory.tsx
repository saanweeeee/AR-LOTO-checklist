export default function ScanHistory() {
  const data = [
    {
      equipment: "Laptop",
      status: "Complete",
    },
    {
      equipment: "Cell Phone",
      status: "Complete",
    },
  ];

  return (
    <div
      style={{
        background: "#1e293b",
        color: "white",
        borderRadius: 16,
        padding: 20,
      }}
    >
      <h2>Scan History</h2>

      <table
        style={{
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th>Equipment</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map(
            (item, index) => (
              <tr key={index}>
                <td>
                  {
                    item.equipment
                  }
                </td>

                <td>
                  {item.status}
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}