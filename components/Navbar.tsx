// import Image from "next/image";

// export default function Navbar() {
//   return (
//     <div
//       style={{
//         background: "#111827",
//         padding: "12px 24px",
//         borderBottom: "1px solid #334155",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//       }}
//     >
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: 16,
//         }}
//       >
//         <Image
//           src="/saint-gobain-logo.png"
//           alt="Saint-Gobain Logo"
//           width={180}
//           height={50}
//           priority
//         />

//         <div>
//           <h1
//             style={{
//               margin: 0,
//               color: "white",
//               fontSize: 24,
//               fontWeight: 700,
//             }}
//           >
//             AR-LOTO Portal
//           </h1>

//           <p
//             style={{
//               margin: 0,
//               color: "#94a3b8",
//               fontSize: 14,
//             }}
//           >
//             AI-Powered Equipment Inspection System
//           </p>
//         </div>
//       </div>

//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: 10,
//         }}
//       >
//         <div
//           style={{
//             width: 10,
//             height: 10,
//             borderRadius: "50%",
//             background: "#22c55e",
//           }}
//         />

//         <span
//           style={{
//             color: "white",
//             fontWeight: 600,
//           }}
//         >
//           System Online
//         </span>
//       </div>
//     </div>
//   );
// }






// //with logo
// import Image from "next/image";

// export default function Navbar() {
//   return (
//     <div
//       style={{
//         background: "#111827",
//         padding: "12px 24px",
//         borderBottom: "1px solid #334155",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//       }}
//     >
//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: 16,
//         }}
//       >
//         <Image
//           src="/Saint-Gobain-logo.png"
//           alt="Saint-Gobain Logo"
//           width={180}
//           height={50}
//           priority
//         />

//         <div>
//           <h1
//             style={{
//               margin: 0,
//               color: "white",
//               fontSize: 24,
//               fontWeight: 700,
//             }}
//           >
//             AR-LOTO Portal
//           </h1>

//           <p
//             style={{
//               margin: 0,
//               color: "#94a3b8",
//               fontSize: 14,
//             }}
//           >
//             AI-Powered Equipment Inspection System
//           </p>
//         </div>
//       </div>

//       <div
//         style={{
//           display: "flex",
//           alignItems: "center",
//           gap: 10,
//         }}
//       >
//         <div
//           style={{
//             width: 10,
//             height: 10,
//             borderRadius: "50%",
//             background: "#22c55e",
//           }}
//         />

//         <span
//           style={{
//             color: "white",
//             fontWeight: 600,
//           }}
//         >
//           System Online
//         </span>
//       </div>
//     </div>
//   );
// }






export default function Navbar() {
  return (
    <header
  style={{
    height: 55,
    background: "#172033",
    borderBottom: "1px solid #243047",

    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",

    padding: "0 18px",
  }}
>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 15,
        }}
      >
        <img
          src="/Saint-Gobain-logo.png"
          alt="Saint Gobain"
          style={{
            height: 42,
            objectFit: "contain",
          }}
        />

        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            AR SSAM Portal
          </h2>

          <div
            style={{
              color: "#94a3b8",
              fontSize: 14,
            }}
          >
            AR Powered Equipment Inspection
          </div>
        </div>
      </div>

      <div
        style={{
          background: "#16a34a",
          color: "white",
          padding: "8px 18px",
          borderRadius: 50,
          fontWeight: 600,
        }}
      >
        ● System Online
      </div>
    </header>
  );
}