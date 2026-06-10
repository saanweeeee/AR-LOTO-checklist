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

  const toggleItem = (index: number) => {
    const updated = [...checked];
    updated[index] = !updated[index];
    setChecked(updated);
  };

  const completed =
    checked.filter(Boolean).length;

  useEffect(() => {
    async function saveInspection() {
      if (
        completed === items.length &&
        items.length > 0 &&
        !saved
      ) {
        try {
          await fetch(
            "https://script.google.com/macros/s/AKfycbzazJv--P4WIVIZ6_BWXMiMs6Gj5gUJ2Xy-DxL2HnjkqzwRTl6Om3VcSJAjHUUzHLyp/exec",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                equipment,
                datetime:
                  new Date().toLocaleString(),
                status:
                  "Completed",
              }),
            }
          );

          setSaved(true);

          console.log(
            "Inspection saved to Google Sheet"
          );
        } catch (err) {
          console.error(err);
        }
      }
    }

    saveInspection();
  }, [
    completed,
    items.length,
    saved,
    equipment,
  ]);

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 20,
        width: 320,
        background:
          "rgba(0,0,0,0.85)",
        color: "white",
        padding: 15,
        borderRadius: 10,
        border:
          "2px solid lime",
        zIndex: 1000,
      }}
    >
      <h3>
        LOTO Checklist
      </h3>

      <p>
        Equipment:
        {" "}
        {equipment}
      </p>

      <p>
        Progress:
        {" "}
        {completed}/{items.length}
      </p>

      {items.map(
        (item, index) => (
          <div key={index}>
            <label>
              <input
                type="checkbox"
                checked={
                  checked[index]
                }
                onChange={() =>
                  toggleItem(index)
                }
              />
              {" "}
              {item}
            </label>
          </div>
        )
      )}

      {completed ===
        items.length &&
        items.length > 0 && (
          <div
            style={{
              marginTop: 15,
              color: "lime",
              fontWeight:
                "bold",
            }}
          >
            ✅ Inspection Complete
            <br />
            Saved to Google Sheet
          </div>
        )}
    </div>
  );
}