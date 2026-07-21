// import CameraFeed from "./CameraFeed";

// export default function Dashboard() {
//   return (
//     <div
//       style={{
//         padding: 12,
//         maxWidth: "100%",
//         height: "calc(100vh - 80px)",
//         overflow: "hidden",
//       }}
//     >
//       <div
//         style={{
//           display: "grid",
//           gridTemplateColumns: "4fr 1fr",
//           gap: 12,
//           height: "100%",
//         }}
//       >
//         {/* Camera Section */}

//         <div
//           style={{
//             background: "#1e293b",
//             borderRadius: 20,
//             padding: 12,
//             overflow: "hidden",
//           }}
//         >
//           <h2
//             style={{
//               color: "white",
//               marginTop: 0,
//               marginBottom: 4,
//             }}
//           >
//             Live AR Inspection
//           </h2>

//           <p
//             style={{
//               color: "#94a3b8",
//               marginTop: 0,
//               marginBottom: 10,
//             }}
//           >
//             Real-time equipment recognition and
//             Lockout/Tagout verification
//           </p>

//           <CameraFeed />
//         </div>

//         {/* Right Panel */}

//         <div
//           style={{
//             display: "flex",
//             flexDirection: "column",
//             gap: 12,
//           }}
//         >
//           <div
//             style={{
//               background: "#1e293b",
//               borderRadius: 20,
//               padding: 20,
//               color: "white",
//             }}
//           >
//             <h3>System Status</h3>

//             <p>🟢 Camera Active</p>
//             <p>🤖 TensorFlow Loaded</p>
//             <p>📋 LOTO Ready</p>
//           </div>

//           <div
//             style={{
//               background: "#1e293b",
//               borderRadius: 20,
//               padding: 20,
//               color: "white",
//             }}
//           >
//             <h3>Current Inspection</h3>

//             <p
//               style={{
//                 color: "#94a3b8",
//               }}
//             >
//               Waiting for equipment detection...
//             </p>
//           </div>

//           <div
//             style={{
//               background: "#1e293b",
//               borderRadius: 20,
//               padding: 20,
//               color: "white",
//             }}
//           >
//             <h3>Google Sheets Logging</h3>

//             <p
//               style={{
//                 color: "#94a3b8",
//               }}
//             >
//               Inspection records are
//               automatically stored.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }








// import CameraFeed from "./CameraFeed";

// export default function Dashboard() {
//   return (
//     <div
//       style={{
//         padding: 20,
//         height: "calc(100vh - 70px)",
//       }}
//     >
//       <CameraFeed />
//     </div>
//   );
// }





import CameraFeed from "./CameraFeed";

export default function Dashboard() {
  return (
    <div
      style={{
        padding: 12,
        maxWidth: "100%",
        minHeight: "calc(100vh - 80px)",
        overflowY: "auto",
        overflowX: "hidden",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "4fr 1fr",
          gap: 12,
          alignItems: "start",
        }}
      >
        {/* Camera Section */}

        <div
          style={{
            background: "#1e293b",
            borderRadius: 20,
            padding: 12,
          }}
        >
          <h2
            style={{
              color: "white",
              marginTop: 0,
              marginBottom: 4,
            }}
          >
            Live AR Inspection
          </h2>

          <p
            style={{
              color: "#94a3b8",
              marginTop: 0,
              marginBottom: 10,
            }}
          >
            Real-time equipment recognition and
            Lockout/Tagout verification
          </p>

          <CameraFeed />
        </div>

        {/* Right Panel */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            position: "sticky",
            top: 12,
          }}
        >
          <div
            style={{
              background: "#1e293b",
              borderRadius: 20,
              padding: 20,
              color: "white",
            }}
          >
            <h3>System Status</h3>

            <p>Camera Active</p>
            <p>TensorFlow Loaded</p>
            <p>LOTO Ready</p>
          </div>

          <div
            style={{
              background: "#1e293b",
              borderRadius: 20,
              padding: 20,
              color: "white",
            }}
          >
            <h3>Current Inspection</h3>

            <p
              style={{
                color: "#94a3b8",
              }}
            >
              Waiting for equipment detection...
            </p>
          </div>

          <div
            style={{
              background: "#1e293b",
              borderRadius: 20,
              padding: 20,
              color: "white",
            }}
          >
            <h3>Google Sheets Logging</h3>

            <p
              style={{
                color: "#94a3b8",
              }}
            >
              Inspection records are automatically stored.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}