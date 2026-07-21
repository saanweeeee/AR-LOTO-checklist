// import CameraFeed from "../components/CameraFeed";

import CameraFeed from "@/components/CameraFeed";

// export default function Home() {
//   return (
//     <main>
//       <h1>Equipment Recognition Demo</h1>
//       <CameraFeed />
//     </main>
//   );
// }





// import CameraFeed from "../components/CameraFeed";

// export default function Home() {
//   return (
//     <main
//       style={{
//         padding: "20px",
//         maxWidth: "1000px",
//         margin: "0 auto"
//       }}
//     >
//       <h1>
//         AR Equipment Recognition
//       </h1>

//       <CameraFeed />
//     </main>
//   );
// }







// import CameraFeed from "../components/CameraFeed";

// export default function Home() {
//   return (
//     <main
//       style={{
//         padding: 20,
//         maxWidth: 1000,
//         margin: "0 auto",
//       }}
//     >
//       <h1>AR Equipment Recognition Demo</h1>

//       <CameraFeed />
//     </main>
//   );
// }






// import CameraFeed from "../components/CameraFeed";

// export default function Home() {
//   return (
//     <main
//       style={{
//         maxWidth: 1000,
//         margin: "0 auto",
//         padding: 20,
//       }}
//     >
//       <h1>
//         AR Equipment Recognition
//       </h1>

//       <CameraFeed />
//     </main>
//   );
// }




// // :
// import CameraFeed from "../components/CameraFeed";

// export default function Home() {
//   return (
//     <main className="min-h-screen bg-slate-950 text-white">
//       {/* Header */}
//       <header
//         className="
//           border-b
//           border-slate-800
//           px-8
//           py-6
//         "
//       >
//         <h1 className="text-4xl font-bold">
//           AR-LOTO Assistant
//         </h1>

//         <p className="mt-2 text-slate-400">
//           AI-Powered Equipment Recognition &
//           Lockout/Tagout Inspection System
//         </p>
//       </header>

//       {/* Main Content */}
//       <section className="p-8">
//         <div
//           className="
//             mx-auto
//             max-w-7xl
//           "
//         >
//           <CameraFeed />
//         </div>
//       </section>
//     </main>
//   );
// }




// //final modern website 1 vibe:
// import Navbar from "../components/Navbar";
// import Dashboard from "../components/Dashboard";

// export default function Home() {
//   return (
//     <main
//       style={{
//         minHeight: "100vh",
//         background: "#0f172a",
//       }}
//     >
//       <Navbar />
//       <Dashboard />
//     </main>
//   );
// }







import Navbar from "../components/Navbar";
import Dashboard from "../components/Dashboard";

export default function Home() {
  return (
    <main
      style={{
        background: "#0f172a",
        height: "100vh",
        color: "white",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar />
      <Dashboard />
    </main>
  );
}