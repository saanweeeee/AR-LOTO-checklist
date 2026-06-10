// "use client";

// type ChecklistProps = {
//   items: string[];
// };

// export default function Checklist({
//   items,
// }: ChecklistProps) {
//   return (
//     <div
//       style={{
//         marginTop: "20px",
//         padding: "20px",
//         border: "1px solid #ccc",
//         borderRadius: "8px",
//       }}
//     >
//       <h3>Checklist</h3>

//       {items.map((item) => (
//         <div key={item}>
//           <input type="checkbox" /> {item}
//         </div>
//       ))}
//     </div>
//   );
// }



// "use client";

// type Props = {
//   items: string[];
// };

// export default function Checklist({ items }: Props) {
//   return (
//     <div
//       style={{
//         marginTop: 20,
//         padding: 20,
//         border: "1px solid #ddd",
//         borderRadius: 10,
//       }}
//     >
//       <h3>LOTO Checklist</h3>

//       {items.map((item) => (
//         <div key={item}>
//           <input type="checkbox" />
//           {" "}
//           {item}
//         </div>
//       ))}
//     </div>
//   );
// }








// "use client";

// type Props = {
//   items: string[];
// };

// export default function Checklist({ items }: Props) {
//   return (
//     <div
//       style={{
//         marginTop: 20,
//         padding: 20,
//         border: "1px solid #ddd",
//         borderRadius: 10,
//         backgroundColor: "#f9f9f9"
//       }}
//     >
//       <h3>LOTO Checklist</h3>

//       {items.map((item) => (
//         <div
//           key={item}
//           style={{ marginBottom: 10 }}
//         >
//           <input type="checkbox" />
//           {" "}
//           {item}
//         </div>
//       ))}
//     </div>
//   );
// }







// "use client";

// type Props = {
//   items: string[];
// };

// export default function Checklist({ items }: Props) {
//   return (
//     <div
//       style={{
//         marginTop: 20,
//         padding: 20,
//         border: "1px solid #ddd",
//         borderRadius: 10,
//         background: "#fafafa",
//       }}
//     >
//       <h3>LOTO Checklist</h3>

//       {items.map((item) => (
//         <div key={item} style={{ marginBottom: 10 }}>
//           <label>
//             <input type="checkbox" /> {item}
//           </label>
//         </div>
//       ))}
//     </div>
//   );
// }



// "use client";

// interface Props {
//   items: string[];
// }

// export default function Checklist({
//   items,
// }: Props) {
//   return (
//     <div
//       style={{
//         marginTop: 20,
//         padding: 20,
//         border: "1px solid #ddd",
//         borderRadius: 10,
//         background: "#f7f7f7",
//       }}
//     >
//       <h3>LOTO Checklist</h3>

//       {items.map((item) => (
//         <div
//           key={item}
//           style={{
//             marginBottom: 10,
//           }}
//         >
//           <label>
//             <input
//               type="checkbox"
//               style={{
//                 marginRight: 10,
//               }}
//             />
//             {item}
//           </label>
//         </div>
//       ))}
//     </div>
//   );
// }

"use client";

interface Props {
  items: string[];
}

export default function Checklist({
  items,
}: Props) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "20px",
        marginTop: "20px",
      }}
    >
      <h3>LOTO Checklist</h3>

      {items.map((item) => (
        <div key={item}>
          <label>
            <input type="checkbox" /> {item}
          </label>
        </div>
      ))}
    </div>
  );
}
