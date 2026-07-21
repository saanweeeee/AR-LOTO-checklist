// "use client";

// interface Props {
//   items: string[];
// }

// export default function ChecklistOverlay({
//   items,
// }: Props) {
//   return (
//     <div
//       style={{
//         position: "absolute",
//         top: 20,
//         right: 20,
//         width: 260,
//         background: "rgba(0,0,0,0.8)",
//         color: "white",
//         padding: 15,
//         borderRadius: 10,
//         border: "2px solid lime",
//         zIndex: 10,
//       }}
//     >
//       <h3>LOTO Checklist</h3>

//       {items.map((item) => (
//         <div
//           key={item}
//           style={{
//             marginBottom: 8,
//           }}
//         >
//           <label>
//             <input
//               type="checkbox"
//               style={{
//                 marginRight: 8,
//               }}
//             />
//             {item}
//           </label>
//         </div>
//       ))}
//     </div>
//   );
// }





// "use client";

// import { useState } from "react";
// import * as XLSX from "xlsx";

// interface Props {
//   items: string[];
// }

// export default function ChecklistOverlay({
//   items,
// }: Props) {
//   const [checked, setChecked] = useState<boolean[]>(
//     new Array(items.length).fill(false)
//   );

//   const toggleItem = (index: number) => {
//     const updated = [...checked];
//     updated[index] = !updated[index];
//     setChecked(updated);
//   };

//   const completed =
//     checked.filter(Boolean).length;

//   const exportInspection = () => {
//     const data = [
//       {
//         Date: new Date().toLocaleString(),
//         CompletedTasks: `${completed}/${items.length}`,
//         Status:
//           completed === items.length
//             ? "Completed"
//             : "In Progress",
//       },
//     ];

//     const worksheet =
//       XLSX.utils.json_to_sheet(data);

//     const workbook =
//       XLSX.utils.book_new();

//     XLSX.utils.book_append_sheet(
//       workbook,
//       worksheet,
//       "Inspection"
//     );

//     XLSX.writeFile(
//       workbook,
//       `Inspection_${Date.now()}.xlsx`
//     );
//   };

//   return (
//     <div
//       style={{
//         position: "absolute",
//         top: 20,
//         right: 20,
//         width: 300,
//         background:
//           "rgba(0,0,0,0.85)",
//         color: "white",
//         padding: 15,
//         borderRadius: 10,
//         border: "2px solid lime",
//         zIndex: 1000,
//       }}
//     >
//       <h3
//         style={{
//           marginTop: 0,
//         }}
//       >
//         LOTO Checklist
//       </h3>

//       <div
//         style={{
//           marginBottom: 15,
//           fontWeight: "bold",
//         }}
//       >
//         Progress: {completed}/
//         {items.length}
//       </div>

//       {items.map(
//         (item, index) => (
//           <div
//             key={index}
//             style={{
//               marginBottom: 8,
//             }}
//           >
//             <label>
//               <input
//                 type="checkbox"
//                 checked={
//                   checked[index]
//                 }
//                 onChange={() =>
//                   toggleItem(index)
//                 }
//                 style={{
//                   marginRight: 8,
//                 }}
//               />
//               {item}
//             </label>
//           </div>
//         )
//       )}

//       {completed ===
//         items.length &&
//         items.length > 0 && (
//           <div
//             style={{
//               marginTop: 15,
//               color: "lime",
//               fontWeight:
//                 "bold",
//             }}
//           >
//             ✅ Inspection Complete
//           </div>
//         )}

//       <button
//         onClick={exportInspection}
//         style={{
//           marginTop: 15,
//           padding:
//             "8px 12px",
//           cursor: "pointer",
//           width: "100%",
//         }}
//       >
//         Export Excel
//       </button>
//     </div>
//   );
// }








// "use client";

// import { useState, useEffect } from "react";

// interface Props {
//   items: string[];
//   equipment: string;
// }

// export default function ChecklistOverlay({
//   items,
//   equipment,
// }: Props) {
//   const [checked, setChecked] = useState<boolean[]>(
//     new Array(items.length).fill(false)
//   );

//   const [saved, setSaved] = useState(false);

//   const toggleItem = (index: number) => {
//     const updated = [...checked];
//     updated[index] = !updated[index];
//     setChecked(updated);
//   };

//   const completed =
//     checked.filter(Boolean).length;

//   useEffect(() => {
//     async function saveInspection() {
//       if (
//         completed === items.length &&
//         items.length > 0 &&
//         !saved
//       ) {
//         try {
//           await fetch(
//             "https://script.google.com/macros/s/AKfycbzazJv--P4WIVIZ6_BWXMiMs6Gj5gUJ2Xy-DxL2HnjkqzwRTl6Om3VcSJAjHUUzHLyp/exec",
//             {
//               method: "POST",
//               headers: {
//                 "Content-Type":
//                   "application/json",
//               },
//               body: JSON.stringify({
//                 equipment,
//                 datetime:
//                   new Date().toLocaleString(),
//                 status:
//                   "Completed",
//               }),
//             }
//           );

//           setSaved(true);

//           console.log(
//             "Inspection saved to Google Sheet"
//           );
//         } catch (err) {
//           console.error(err);
//         }
//       }
//     }

//     saveInspection();
//   }, [
//     completed,
//     items.length,
//     saved,
//     equipment,
//   ]);

//   return (
//     <div
//       style={{
//         position: "absolute",
//         top: 20,
//         right: 20,
//         width: 320,
//         background:
//           "rgba(0,0,0,0.85)",
//         color: "white",
//         padding: 15,
//         borderRadius: 10,
//         border:
//           "2px solid lime",
//         zIndex: 1000,
//       }}
//     >
//       <h3>
//         LOTO Checklist
//       </h3>

//       <p>
//         Equipment:
//         {" "}
//         {equipment}
//       </p>

//       <p>
//         Progress:
//         {" "}
//         {completed}/{items.length}
//       </p>

//       {items.map(
//         (item, index) => (
//           <div key={index}>
//             <label>
//               <input
//                 type="checkbox"
//                 checked={
//                   checked[index]
//                 }
//                 onChange={() =>
//                   toggleItem(index)
//                 }
//               />
//               {" "}
//               {item}
//             </label>
//           </div>
//         )
//       )}

//       {completed ===
//         items.length &&
//         items.length > 0 && (
//           <div
//             style={{
//               marginTop: 15,
//               color: "lime",
//               fontWeight:
//                 "bold",
//             }}
//           >
//             ✅ Inspection Complete
//             <br />
//             Saved to Google Sheet
//           </div>
//         )}
//     </div>
//   );
// }




// "use client";

// import { useState, useEffect } from "react";

// interface Props {
//   items: string[];
//   equipment: string;
// }

// export default function ChecklistOverlay({
//   items,
//   equipment,
// }: Props) {
//   const [checked, setChecked] = useState<boolean[]>(
//     new Array(items.length).fill(false)
//   );

//   const [saved, setSaved] = useState(false);

//   const toggleItem = (index: number) => {
//     const updated = [...checked];
//     updated[index] = !updated[index];
//     setChecked(updated);
//   };

//   const completed =
//     checked.filter(Boolean).length;

//   useEffect(() => {
//     async function saveInspection() {
//       if (
//         completed === items.length &&
//         items.length > 0 &&
//         !saved
//       ) {
//         try {
//           await fetch(
//             "https://script.google.com/macros/s/AKfycbzazJv--P4WIVIZ6_BWXMiMs6Gj5gUJ2Xy-DxL2HnjkqzwRTl6Om3VcSJAjHUUzHLyp/exec",
//             {
//               method: "POST",
//               headers: {
//                 "Content-Type":
//                   "application/json",
//               },
//               body: JSON.stringify({
//                 equipment,
//                 datetime:
//                   new Date().toLocaleString(),
//                 status:
//                   "Completed",
//               }),
//             }
//           );

//           setSaved(true);

//           console.log(
//             "Inspection saved to Google Sheet"
//           );
//         } catch (err) {
//           console.error(err);
//         }
//       }
//     }

//     saveInspection();
//   }, [
//     completed,
//     items.length,
//     saved,
//     equipment,
//   ]);

//   return (
//     <div
//       style={{
//         position: "absolute",
//         top: 20,
//         right: 20,
//         width: 320,
//         background:
//           "rgba(0,0,0,0.85)",
//         color: "white",
//         padding: 15,
//         borderRadius: 10,
//         border:
//           "2px solid lime",
//         zIndex: 1000,
//       }}
//     >
//       <h3>
//         LOTO Checklist
//       </h3>

//       <p>
//         Equipment:
//         {" "}
//         {equipment}
//       </p>

//       <p>
//         Progress:
//         {" "}
//         {completed}/{items.length}
//       </p>

//       {items.map(
//         (item, index) => (
//           <div key={index}>
//             <label>
//               <input
//                 type="checkbox"
//                 checked={
//                   checked[index]
//                 }
//                 onChange={() =>
//                   toggleItem(index)
//                 }
//               />
//               {" "}
//               {item}
//             </label>
//           </div>
//         )
//       )}

//       {completed ===
//         items.length &&
//         items.length > 0 && (
//           <div
//             style={{
//               marginTop: 15,
//               color: "lime",
//               fontWeight:
//                 "bold",
//             }}
//           >
//             ✅ Inspection Complete
//             <br />
//             Saved to Google Sheet
//           </div>
//         )}
//     </div>
//   );
// }











//modern website vibe:
"use client";

import { useState, useEffect } from "react";

interface Props {
  items: string[];
  equipment: string;
}

export default function ChecklistOverlay({
  items,
  equipment,
}: Props) {
  const [checked, setChecked] = useState<boolean[]>(
    new Array(items.length).fill(false)
  );

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setChecked(new Array(items.length).fill(false));
    setSaved(false);
  }, [items]);

  const toggleItem = (index: number) => {
    const updated = [...checked];
    updated[index] = !updated[index];
    setChecked(updated);
  };

  const completed = checked.filter(Boolean).length;

  const progress =
    items.length > 0
      ? (completed / items.length) * 100
      : 0;

  useEffect(() => {
    async function saveInspection() {
      if (
        completed !== items.length ||
        items.length === 0 ||
        saved
      )
        return;

      try {
        await fetch(
          "https://script.google.com/macros/s/AKfycbwAQnS3tqYsW9kndBI86TeHeJoBVn3GzLo-51nQ-2t9VG9NgJsZG95mUQHIF9kBYQPVeA/exec",
          {
            method: "POST",
            mode: "no-cors",
            body: JSON.stringify({
              timestamp:
                new Date().toLocaleString(),
              equipment,
              status: "Completed",
              tasksCompleted: `${completed}/${items.length}`,
            }),
          }
        );

        setSaved(true);

        console.log(
          "Inspection saved successfully."
        );
      } catch (err) {
        console.error(
          "Google Sheets Error:",
          err
        );
      }
    }

    saveInspection();
  }, [
    completed,
    items.length,
    equipment,
    saved,
  ]);

  return (
    <div
      style={{
        position: "absolute",
        top: 12,
        right: 12,
        width: 310,
        maxHeight: "92%",
        overflowY: "auto",

        background:
          "rgba(15,23,42,0.92)",

        backdropFilter: "blur(15px)",

        color: "white",

        padding: 18,

        borderRadius: 16,

        border:
          "1px solid rgba(255,255,255,0.08)",

        boxShadow:
          "0 10px 30px rgba(0,0,0,.45)",

        zIndex: 1000,
      }}
    >
      <h2
        style={{
          margin: 0,
          marginBottom: 10,
          fontSize: 20,
        }}
      >
        AR-LOTO Checklist
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: 15,
        }}
      >
        Equipment:&nbsp;
        <strong
          style={{
            color: "#fff",
          }}
        >
          {equipment}
        </strong>
      </p>

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          marginBottom: 8,
        }}
      >
        <span>Progress</span>

        <span>
          {completed}/{items.length}
        </span>
      </div>

      <div
        style={{
          width: "100%",
          height: 10,
          background: "#334155",
          borderRadius: 999,
          overflow: "hidden",
          marginBottom: 18,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "#22c55e",
            transition: ".3s",
          }}
        />
      </div>

      {items.map((item, index) => (
        <label
          key={index}
          style={{
            display: "flex",
            gap: 10,
            alignItems: "center",
            marginBottom: 12,
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            checked={checked[index]}
            onChange={() =>
              toggleItem(index)
            }
            style={{
              width: 18,
              height: 18,
            }}
          />

          <span
            style={{
              textDecoration:
                checked[index]
                  ? "line-through"
                  : "none",

              color:
                checked[index]
                  ? "#94a3b8"
                  : "#fff",
            }}
          >
            {item}
          </span>
        </label>
      ))}

      {completed === items.length &&
        items.length > 0 && (
          <div
            style={{
              marginTop: 16,
              padding: 14,
              borderRadius: 12,
              background:
                "rgba(34,197,94,.18)",
              border:
                "1px solid #22c55e",
            }}
          >
            <div
              style={{
                color: "#22c55e",
                fontWeight: "bold",
                fontSize: 16,
              }}
            >
              ✅ Inspection Complete
            </div>

            <div
              style={{
                marginTop: 8,
                color: "#e2e8f0",
                fontSize: 14,
              }}
            >
              {saved
                ? "Inspection saved to Google Sheets"
                : "Saving inspection..."}
            </div>

            <div
              style={{
                marginTop: 8,
                color: "#94a3b8",
                fontSize: 13,
              }}
            >
              Tasks Completed:{" "}
              {completed}/{items.length}
            </div>
          </div>
        )}
    </div>
  );
}