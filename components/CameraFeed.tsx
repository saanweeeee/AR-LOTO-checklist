// "use client";

// import { useEffect, useRef, useState } from "react";

// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   const [detected, setDetected] = useState("Nothing");

//   useEffect(() => {
//     let timer: NodeJS.Timeout;

//     async function start() {
//       try {
//         const stream =
//           await navigator.mediaDevices.getUserMedia({
//             video: true,
//           });

//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//         }

//         const model = await cocoSsd.load();

//         timer = setInterval(async () => {
//           if (!videoRef.current) return;

//           const predictions =
//             await model.detect(videoRef.current);

//           const found = predictions.find(
//             (p) =>
//               p.class === "laptop" ||
//               p.class === "cell phone"
//           );

//           if (found) {
//             setDetected(found.class);
//           } else {
//             setDetected("Nothing");
//           }
//         }, 1000);
//       } catch (error) {
//         console.error(error);
//       }
//     }

//     start();

//     return () => {
//       if (timer) clearInterval(timer);
//     };
//   }, []);

//   return (
//     <div>
//       <h2>Camera Feed</h2>

//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         width={800}
//         style={{
//           border: "2px solid #ccc",
//           borderRadius: "8px",
//           maxWidth: "100%",
//         }}
//       />

//       <h2 style={{ marginTop: "20px" }}>
//         Detected: {detected}
//       </h2>
//     </div>
//   );
// }








// "use client";

// import { useEffect, useRef, useState } from "react";

// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import Checklist from "./Checklist";
// import { equipmentData } from "../data/equipment";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   const [detected, setDetected] =
//     useState("Nothing");

//   useEffect(() => {
//     let timer: NodeJS.Timeout;

//     async function start() {
//       try {
//         const stream =
//           await navigator.mediaDevices.getUserMedia({
//             video: true
//           });

//         if (videoRef.current) {
//           videoRef.current.srcObject =
//             stream;
//         }

//         const model =
//           await cocoSsd.load();

//         console.log(
//           "COCO SSD model loaded"
//         );

//         timer = setInterval(
//           async () => {
//             if (!videoRef.current) return;

//             const predictions =
//               await model.detect(
//                 videoRef.current
//               );

//             const found =
//               predictions.find(
//                 (p) =>
//                   p.class ===
//                     "laptop" ||
//                   p.class ===
//                     "cell phone"
//               );

//             if (found) {
//               setDetected(
//                 found.class
//               );
//             } else {
//               setDetected(
//                 "Nothing"
//               );
//             }
//           },
//           1000
//         );
//       } catch (error) {
//         console.error(
//           "Camera Error:",
//           error
//         );
//       }
//     }

//     start();

//     return () => {
//       if (timer) {
//         clearInterval(timer);
//       }
//     };
//   }, []);

//   const config =
//     detected !== "Nothing"
//       ? equipmentData[
//           detected as keyof typeof equipmentData
//         ]
//       : null;

//   return (
//     <div>
//       <h2>Camera Feed</h2>

//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         width={800}
//         style={{
//           border:
//             "2px solid #ccc",
//           borderRadius: "8px",
//           maxWidth: "100%"
//         }}
//       />

//       <h2
//         style={{
//           marginTop: 20
//         }}
//       >
//         Detected: {detected}
//       </h2>

//       {config && (
//         <>
//           <div
//             style={{
//               marginTop: 20
//             }}
//           >
//             <h3>
//               Detected Parts
//             </h3>

//             <ul>
//               {config.parts.map(
//                 (part) => (
//                   <li key={part}>
//                     {part}
//                   </li>
//                 )
//               )}
//             </ul>
//           </div>

//           <Checklist
//             items={
//               config.checklist
//             }
//           />
//         </>
//       )}
//     </div>
//   );
// }










// "use client";

// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import Checklist from "./Checklist";
// import { equipmentData } from "../data/equipment";

// type EquipmentKey = "laptop" | "cell phone";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   const [detected, setDetected] = useState<string>("Nothing");

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function init() {
//       try {
//         const stream = await navigator.mediaDevices.getUserMedia({
//           video: true,
//         });

//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//         }

//         const model = await cocoSsd.load();

//         interval = setInterval(async () => {
//           if (!videoRef.current) return;

//           const predictions = await model.detect(videoRef.current);

//           console.log("Predictions:", predictions);

//           const found = predictions.find(
//             (p) =>
//               p.class === "laptop" ||
//               p.class === "cell phone"
//           );

//           if (found) {
//             console.log("Detected:", found.class);
//             setDetected(found.class);
//           } else {
//             setDetected("Nothing");
//           }
//         }, 1000);
//       } catch (err) {
//         console.error(err);
//       }
//     }

//     init();

//     return () => {
//       if (interval) clearInterval(interval);
//     };
//   }, []);

//   let config = null;

//   if (detected === "laptop") {
//     config = equipmentData.laptop;
//   }

//   if (detected === "cell phone") {
//     config = equipmentData["cell phone"];
//   }

//   return (
//     <div>
//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         width={800}
//         style={{
//           border: "2px solid #ccc",
//           borderRadius: "8px",
//           maxWidth: "100%",
//         }}
//       />

//       <div style={{ marginTop: 20 }}>
//         <h2>Detected: {detected}</h2>

//         <p>
//           Config Status:{" "}
//           <strong>
//             {config ? "FOUND ✅" : "NOT FOUND ❌"}
//           </strong>
//         </p>
//       </div>

//       {config && (
//         <div
//           style={{
//             marginTop: 20,
//             padding: 20,
//             border: "1px solid #ccc",
//             borderRadius: 10,
//           }}
//         >
//           <h3>Detected Parts</h3>

//           <ul>
//             {config.parts.map((part) => (
//               <li key={part}>{part}</li>
//             ))}
//           </ul>

//           <Checklist items={config.checklist} />
//         </div>
//       )}
//     </div>
//   );
// }











    // "use client";

    // import { useEffect, useRef, useState } from "react";
    // import * as cocoSsd from "@tensorflow-models/coco-ssd";
    // import "@tensorflow/tfjs";

    // import Checklist from "./Checklist";
    // import { equipmentData } from "../data/equipment";

    // export default function CameraFeed() {
    // const videoRef = useRef<HTMLVideoElement>(null);

    // const [detected, setDetected] =
    //     useState("Nothing");

    // useEffect(() => {
    //     let timer: NodeJS.Timeout;

    //     async function init() {
    //     try {
    //         const stream =
    //         await navigator.mediaDevices.getUserMedia({
    //             video: true,
    //         });

    //         if (videoRef.current) {
    //         videoRef.current.srcObject =
    //             stream;
    //         }

    //         const model =
    //         await cocoSsd.load();

    //         console.log(
    //         "Model Loaded"
    //         );

    //         timer = setInterval(
    //         async () => {
    //             if (!videoRef.current)
    //             return;

    //             const predictions =
    //             await model.detect(
    //                 videoRef.current
    //             );

    //             const found =
    //             predictions.find(
    //                 (p) =>
    //                 p.class ===
    //                     "laptop" ||
    //                 p.class ===
    //                     "cell phone"
    //             );

    //             if (found) {
    //             setDetected(
    //                 found.class
    //             );
    //             } else {
    //             setDetected(
    //                 "Nothing"
    //             );
    //             }
    //         },
    //         1000
    //         );
    //     } catch (err) {
    //         console.error(err);
    //     }
    //     }

    //     init();

    //     return () => {
    //     if (timer)
    //         clearInterval(timer);
    //     };
    // }, []);

    // const equipmentMap = {
    //     laptop:
    //     equipmentData.laptop,

    //     "cell phone":
    //     equipmentData[
    //         "cell phone"
    //     ],
    // };

    // const config =
    //     equipmentMap[
    //     detected as keyof typeof equipmentMap
    //     ] || null;

    // return (
    //     <div>
    //     <video
    //         ref={videoRef}
    //         autoPlay
    //         playsInline
    //         muted
    //         width={800}
    //         style={{
    //         border:
    //             "2px solid #ccc",
    //         borderRadius: 8,
    //         maxWidth: "100%",
    //         }}
    //     />

    //     <div
    //         style={{
    //         marginTop: 20,
    //         }}
    //     >
    //         <h2>
    //         Detected: {detected}
    //         </h2>

    //         <p>
    //         Status:{" "}
    //         {config
    //             ? "Checklist Loaded ✅"
    //             : "Waiting for Equipment"}
    //         </p>
    //     </div>

    //     {config && (
    //         <div
    //         style={{
    //             marginTop: 20,
    //             padding: 20,
    //             border:
    //             "1px solid #ddd",
    //             borderRadius: 10,
    //         }}
    //         >
    //         <h3>
    //             Equipment Parts
    //         </h3>

    //         <ul>
    //             {config.parts.map(
    //             (part) => (
    //                 <li key={part}>
    //                 {part}
    //                 </li>
    //             )
    //             )}
    //         </ul>

    //         <Checklist
    //             items={
    //             config.checklist
    //             }
    //         />
    //         </div>
    //     )}
    //     </div>
    // );
    // }





// "use client";

// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import Checklist from "./Checklist";
// import { equipmentData } from "../data/equipment";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   const [detected, setDetected] = useState("Nothing");

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function startCamera() {
//       try {
//         const stream =
//           await navigator.mediaDevices.getUserMedia({
//             video: true,
//           });

//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//         }

//         const model = await cocoSsd.load();

//         interval = setInterval(async () => {
//           if (!videoRef.current) return;

//           const predictions =
//             await model.detect(videoRef.current);

//           const found = predictions.find(
//             (p) =>
//               p.class === "laptop" ||
//               p.class === "cell phone"
//           );

//           if (found) {
//             setDetected(found.class);
//           } else {
//             setDetected("Nothing");
//           }
//         }, 1000);
//       } catch (err) {
//         console.error(err);
//       }
//     }

//     startCamera();

//     return () => {
//       if (interval) clearInterval(interval);
//     };
//   }, []);

//   // SIMPLE CONFIG LOOKUP
//   const config =
//     detected === "laptop"
//       ? equipmentData.laptop
//       : detected === "cell phone"
//       ? equipmentData["cell phone"]
//       : null;

//   return (
//     <div>
//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         width={800}
//         style={{
//           border: "2px solid #ccc",
//           borderRadius: "8px",
//           maxWidth: "100%",
//         }}
//       />

//       <h2 style={{ marginTop: 20 }}>
//         Detected: {detected}
//       </h2>

//       <p>
//         Config Loaded: {config ? "YES" : "NO"}
//       </p>

//       {config && (
//         <>
//           <h3>Equipment Parts</h3>

//           <ul>
//             {config.parts.map((part) => (
//               <li key={part}>{part}</li>
//             ))}
//           </ul>

//           <Checklist
//             items={config.checklist}
//           />
//         </>
//       )}
//     </div>
//   );
// }



// "use client";

// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import Checklist from "./Checklist";
// import { equipmentData } from "../data/equipment";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   const [detected, setDetected] = useState("Nothing");
//   const [config, setConfig] = useState<any>(null);

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function start() {
//       const stream =
//         await navigator.mediaDevices.getUserMedia({
//           video: true,
//         });

//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//       }

//       const model = await cocoSsd.load();

//       interval = setInterval(async () => {
//         if (!videoRef.current) return;

//         const predictions =
//           await model.detect(videoRef.current);

//         const found = predictions.find(
//           (p) =>
//             p.class === "laptop" ||
//             p.class === "cell phone"
//         );

//         if (found) {
//           setDetected(found.class);

//           if (found.class === "laptop") {
//             setConfig(equipmentData.laptop);
//           } else if (
//             found.class === "cell phone"
//           ) {
//             setConfig(
//               equipmentData["cell phone"]
//             );
//           }
//         } else {
//           setDetected("Nothing");
//           setConfig(null);
//         }
//       }, 1000);
//     }

//     start();

//     return () => {
//       if (interval) clearInterval(interval);
//     };
//   }, []);

//   return (
//     <div>
//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         width={800}
//         style={{
//           border: "2px solid #ccc",
//           borderRadius: 8,
//           maxWidth: "100%",
//         }}
//       />

//       <h2 style={{ marginTop: 20 }}>
//         Detected: {detected}
//       </h2>

//       <p>
//         Config Loaded: {config ? "YES" : "NO"}
//       </p>

//       {config && (
//         <>
//           <h3>Equipment Parts</h3>

//           <ul>
//             {config.parts.map(
//               (part: string) => (
//                 <li key={part}>
//                   {part}
//                 </li>
//               )
//             )}
//           </ul>

//           <Checklist
//             items={config.checklist}
//           />
//         </>
//       )}
//     </div>
//   );
// }







// "use client";

// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import Checklist from "./Checklist";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   const [detected, setDetected] = useState("Nothing");
//   const [parts, setParts] = useState<string[]>([]);
//   const [checklist, setChecklist] = useState<string[]>([]);

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function start() {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//       });

//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//       }

//       const model = await cocoSsd.load();

//       interval = setInterval(async () => {
//         if (!videoRef.current) return;

//         const predictions = await model.detect(videoRef.current);

//         const found = predictions.find(
//           (p) =>
//             p.class === "laptop" ||
//             p.class === "cell phone"
//         );

//         if (!found) {
//           setDetected("Nothing");
//           setParts([]);
//           setChecklist([]);
//           return;
//         }

//         setDetected(found.class);

//         if (found.class === "laptop") {
//           setParts([
//             "Screen",
//             "Keyboard",
//             "Ports",
//           ]);

//           setChecklist([
//             "Disconnect power",
//             "Inspect screen",
//             "Inspect keyboard",
//             "Inspect ports",
//           ]);
//         }

//         if (found.class === "cell phone") {
//           setParts([
//             "Camera",
//             "Buttons",
//             "Charging Port",
//           ]);

//           setChecklist([
//             "Power off device",
//             "Inspect camera",
//             "Inspect buttons",
//             "Inspect charging port",
//           ]);
//         }
//       }, 1000);
//     }

//     start();

//     return () => {
//       if (interval) clearInterval(interval);
//     };
//   }, []);

//   return (
//     <div>
//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         width={800}
//         style={{
//           border: "2px solid #ccc",
//           borderRadius: 8,
//           maxWidth: "100%",
//         }}
//       />

//       <h2 style={{ marginTop: 20 }}>
//         Detected: {detected}
//       </h2>

//       {parts.length > 0 && (
//         <>
//           <h3>Equipment Parts</h3>

//           <ul>
//             {parts.map((part) => (
//               <li key={part}>{part}</li>
//             ))}
//           </ul>

//           <Checklist items={checklist} />
//         </>
//       )}
//     </div>
//   );
// }







// "use client";

// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import Checklist from "./Checklist";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const [detected, setDetected] = useState("Nothing");
//   const [parts, setParts] = useState<string[]>([]);
//   const [checklist, setChecklist] = useState<string[]>([]);

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function start() {
//       const stream =
//         await navigator.mediaDevices.getUserMedia({
//           video: true,
//         });

//       if (videoRef.current) {
//         videoRef.current.srcObject = stream;
//       }

//       const model = await cocoSsd.load();

//       interval = setInterval(async () => {
//         if (!videoRef.current || !canvasRef.current)
//           return;

//         const predictions =
//           await model.detect(videoRef.current);

//         const ctx =
//           canvasRef.current.getContext("2d");

//         if (!ctx) return;

//         // Clear old drawings
//         ctx.clearRect(
//           0,
//           0,
//           canvasRef.current.width,
//           canvasRef.current.height
//         );

//         const found = predictions.find(
//           (p) =>
//             p.class === "laptop" ||
//             p.class === "cell phone"
//         );

//         if (!found) {
//           setDetected("Nothing");
//           setParts([]);
//           setChecklist([]);
//           return;
//         }

//         setDetected(found.class);

//         // Draw box
//         const [x, y, width, height] =
//           found.bbox;

//         ctx.strokeStyle = "lime";
//         ctx.lineWidth = 4;

//         ctx.strokeRect(
//           x,
//           y,
//           width,
//           height
//         );

//         // Label
//         ctx.fillStyle = "lime";
//         ctx.font = "20px Arial";

//         ctx.fillText(
//           `${found.class} (${(
//             found.score * 100
//           ).toFixed(0)}%)`,
//           x,
//           y > 20 ? y - 5 : y + 20
//         );

//         if (found.class === "laptop") {
//           setParts([
//             "Screen",
//             "Keyboard",
//             "Ports",
//           ]);

//           setChecklist([
//             "Disconnect power",
//             "Inspect screen",
//             "Inspect keyboard",
//             "Inspect ports",
//           ]);
//         }

//         if (found.class === "cell phone") {
//           setParts([
//             "Camera",
//             "Buttons",
//             "Charging Port",
//           ]);

//           setChecklist([
//             "Power off device",
//             "Inspect camera",
//             "Inspect buttons",
//             "Inspect charging port",
//           ]);
//         }
//       }, 500);
//     }

//     start();

//     return () => {
//       if (interval)
//         clearInterval(interval);
//     };
//   }, []);

//   return (
//     <div>
//       <div
//         style={{
//           position: "relative",
//           width: "800px",
//           maxWidth: "100%",
//         }}
//       >
//         <video
//           ref={videoRef}
//           autoPlay
//           playsInline
//           muted
//           width={800}
//           style={{
//             border: "2px solid #ccc",
//             borderRadius: 8,
//             width: "100%",
//           }}
//         />

//         <canvas
//           ref={canvasRef}
//           width={800}
//           height={600}
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             pointerEvents: "none",
//           }}
//         />
//       </div>

//       <h2 style={{ marginTop: 20 }}>
//         Detected: {detected}
//       </h2>

//       {parts.length > 0 && (
//         <>
//           <h3>Equipment Parts</h3>

//           <ul>
//             {parts.map((part) => (
//               <li key={part}>
//                 {part}
//               </li>
//             ))}
//           </ul>

//           <Checklist
//             items={checklist}
//           />
//         </>
//       )}
//     </div>
//   );
// }







// "use client";

// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import Checklist from "./Checklist";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const [detected, setDetected] = useState("Nothing");
//   const [parts, setParts] = useState<string[]>([]);
//   const [checklist, setChecklist] = useState<string[]>([]);

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function start() {
//       try {
//         const stream =
//           await navigator.mediaDevices.getUserMedia({
//             video: true,
//           });

//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//         }

//         const model = await cocoSsd.load();

//         interval = setInterval(async () => {
//           if (
//             !videoRef.current ||
//             !canvasRef.current
//           )
//             return;

//           const predictions =
//             await model.detect(videoRef.current);

//           const ctx =
//             canvasRef.current.getContext("2d");

//           if (!ctx) return;

//           // Clear canvas
//           ctx.clearRect(
//             0,
//             0,
//             canvasRef.current.width,
//             canvasRef.current.height
//           );

//           const found = predictions.find(
//             (p) =>
//               p.class === "laptop" ||
//               p.class === "cell phone"
//           );

//           if (!found) {
//             setDetected("Nothing");
//             setParts([]);
//             setChecklist([]);
//             return;
//           }

//           setDetected(found.class);

//           const [x, y, width, height] =
//             found.bbox;

//           // GREEN DETECTION BOX
//           ctx.strokeStyle = "lime";
//           ctx.lineWidth = 4;

//           ctx.strokeRect(
//             x,
//             y,
//             width,
//             height
//           );

//           // EQUIPMENT NAME
//           ctx.fillStyle = "lime";
//           ctx.font = "20px Arial";

//           ctx.fillText(
//             `${found.class} (${(
//               found.score * 100
//             ).toFixed(0)}%)`,
//             x,
//             y > 20 ? y - 5 : y + 20
//           );

//           // ------------------
//           // AR LABELS
//           // ------------------

//           ctx.font = "18px Arial";

//           if (found.class === "laptop") {
//             ctx.fillStyle = "yellow";

//             ctx.fillText(
//               "Screen",
//               x + width * 0.25,
//               y + height * 0.20
//             );

//             ctx.fillText(
//               "Keyboard",
//               x + width * 0.20,
//               y + height * 0.70
//             );

//             ctx.fillText(
//               "Ports",
//               x + width * 0.75,
//               y + height * 0.80
//             );

//             setParts([
//               "Screen",
//               "Keyboard",
//               "Ports",
//             ]);

//             setChecklist([
//               "Disconnect power",
//               "Inspect screen",
//               "Inspect keyboard",
//               "Inspect ports",
//             ]);
//           }

//           if (found.class === "cell phone") {
//             ctx.fillStyle = "cyan";

//             ctx.fillText(
//               "Camera",
//               x + width * 0.15,
//               y + height * 0.15
//             );

//             ctx.fillText(
//               "Buttons",
//               x + width * 0.15,
//               y + height * 0.55
//             );

//             ctx.fillText(
//               "Charging Port",
//               x + width * 0.05,
//               y + height * 0.95
//             );

//             setParts([
//               "Camera",
//               "Buttons",
//               "Charging Port",
//             ]);

//             setChecklist([
//               "Power off device",
//               "Inspect camera",
//               "Inspect buttons",
//               "Inspect charging port",
//             ]);
//           }
//         }, 500);
//       } catch (err) {
//         console.error(err);
//       }
//     }

//     start();

//     return () => {
//       if (interval)
//         clearInterval(interval);
//     };
//   }, []);

//   return (
//     <div>
//       <div
//         style={{
//           position: "relative",
//           width: "800px",
//           maxWidth: "100%",
//         }}
//       >
//         <video
//           ref={videoRef}
//           autoPlay
//           playsInline
//           muted
//           width={800}
//           style={{
//             width: "100%",
//             border: "2px solid #ccc",
//             borderRadius: 8,
//           }}
//         />

//         <canvas
//           ref={canvasRef}
//           width={800}
//           height={600}
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             pointerEvents: "none",
//           }}
//         />
//       </div>

//       <h2 style={{ marginTop: 20 }}>
//         Detected: {detected}
//       </h2>

//       {parts.length > 0 && (
//         <>
//           <h3>Equipment Parts</h3>

//           <ul>
//             {parts.map((part) => (
//               <li key={part}>{part}</li>
//             ))}
//           </ul>

//           <Checklist items={checklist} />
//         </>
//       )}
//     </div>
//   );
// }








// "use client";

// import ChecklistOverlay from "./ChecklistOverlay";
// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const [detected, setDetected] = useState("Nothing");

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function start() {
//       try {
//         const stream =
//           await navigator.mediaDevices.getUserMedia({
//             video: true,
//           });

//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//         }

//         const model = await cocoSsd.load();

//         interval = setInterval(async () => {
//           if (
//             !videoRef.current ||
//             !canvasRef.current
//           )
//             return;

//           const predictions =
//             await model.detect(videoRef.current);

//           const ctx =
//             canvasRef.current.getContext("2d");

//           if (!ctx) return;

//           ctx.clearRect(
//             0,
//             0,
//             canvasRef.current.width,
//             canvasRef.current.height
//           );

//           const found = predictions.find(
//             (p) =>
//               p.class === "laptop" ||
//               p.class === "cell phone"
//           );

//           if (!found) {
//             setDetected("Nothing");
//             return;
//           }

//           setDetected(found.class);

//           const [x, y, width, height] =
//             found.bbox;

//           // -------------------
//           // Detection Box
//           // -------------------

//           ctx.strokeStyle = "lime";
//           ctx.lineWidth = 4;

//           ctx.strokeRect(
//             x,
//             y,
//             width,
//             height
//           );

//           ctx.fillStyle = "lime";
//           ctx.font = "20px Arial";

//           ctx.fillText(
//             `${found.class} (${(
//               found.score * 100
//             ).toFixed(0)}%)`,
//             x,
//             y > 20 ? y - 5 : y + 20
//           );

//           // -------------------
//           // AR Labels
//           // -------------------

//           ctx.font = "18px Arial";

//           if (found.class === "laptop") {
//             ctx.fillStyle = "yellow";

//             ctx.fillText(
//               "Screen",
//               x + width * 0.25,
//               y + height * 0.20
//             );

//             ctx.fillText(
//               "Keyboard",
//               x + width * 0.20,
//               y + height * 0.70
//             );

//             ctx.fillText(
//               "Ports",
//               x + width * 0.75,
//               y + height * 0.80
//             );
//           }

//           if (found.class === "cell phone") {
//             ctx.fillStyle = "cyan";

//             ctx.fillText(
//               "Camera",
//               x + width * 0.15,
//               y + height * 0.15
//             );

//             ctx.fillText(
//               "Buttons",
//               x + width * 0.15,
//               y + height * 0.55
//             );

//             ctx.fillText(
//               "Charging Port",
//               x + width * 0.05,
//               y + height * 0.95
//             );
//           }

//           // =====================
//           // AR CHECKLIST PANEL
//           // =====================

//           const panelX = x + width + 20;
//           const panelY = y;

//           const panelWidth = 260;
//           const panelHeight = 170;

//           ctx.fillStyle =
//             "rgba(0,0,0,0.75)";

//           ctx.fillRect(
//             panelX,
//             panelY,
//             panelWidth,
//             panelHeight
//           );

//           ctx.strokeStyle = "lime";
//           ctx.lineWidth = 2;

//           ctx.strokeRect(
//             panelX,
//             panelY,
//             panelWidth,
//             panelHeight
//           );

//           ctx.fillStyle = "white";
//           ctx.font = "16px Arial";

//           ctx.fillText(
//             "LOTO Checklist",
//             panelX + 10,
//             panelY + 25
//           );

//           let tasks: string[] = [];

//           if (found.class === "laptop") {
//             tasks = [
//               "Disconnect power",
//               "Inspect screen",
//               "Inspect keyboard",
//               "Inspect ports",
//             ];
//           }

//           if (
//             found.class === "cell phone"
//           ) {
//             tasks = [
//               "Power off device",
//               "Inspect camera",
//               "Inspect buttons",
//               "Inspect charging port",
//             ];
//           }

//           tasks.forEach(
//             (task, index) => {
//               ctx.fillText(
//                 `☐ ${task}`,
//                 panelX + 10,
//                 panelY +
//                   55 +
//                   index * 25
//               );
//             }
//           );
//         }, 500);
//       } catch (err) {
//         console.error(err);
//       }
//     }

//     start();

//     return () => {
//       if (interval)
//         clearInterval(interval);
//     };
//   }, []);

//   return (
//     <div>
//       <div
//         style={{
//           position: "relative",
//           width: "800px",
//           maxWidth: "100%",
//         }}
//       >
//         <video
//           ref={videoRef}
//           autoPlay
//           playsInline
//           muted
//           width={800}
//           style={{
//             width: "100%",
//             border:
//               "2px solid #ccc",
//             borderRadius: 8,
//           }}
//         />

//         <canvas
//           ref={canvasRef}
//           width={800}
//           height={600}
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             pointerEvents:
//               "none",
//           }}
//         />
//       </div>

//       <h2
//         style={{
//           marginTop: 20,
//         }}
//       >
//         Detected: {detected}
//       </h2>
//     </div>
//   );
// }





// "use client";

// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import ChecklistOverlay from "./ChecklistOverlay";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const [detected, setDetected] =
//     useState("Nothing");

//   const [tasks, setTasks] = useState<
//     string[]
//   >([]);

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function start() {
//       try {
//         const stream =
//           await navigator.mediaDevices.getUserMedia({
//             video: true,
//           });

//         if (videoRef.current) {
//           videoRef.current.srcObject =
//             stream;
//         }

//         const model =
//           await cocoSsd.load();

//         interval = setInterval(
//           async () => {
//             if (
//               !videoRef.current ||
//               !canvasRef.current
//             )
//               return;

//             const predictions =
//               await model.detect(
//                 videoRef.current
//               );

//             const ctx =
//               canvasRef.current.getContext(
//                 "2d"
//               );

//             if (!ctx) return;

//             ctx.clearRect(
//               0,
//               0,
//               canvasRef.current.width,
//               canvasRef.current.height
//             );

//             const found =
//               predictions.find(
//                 (p) =>
//                   p.class ===
//                     "laptop" ||
//                   p.class ===
//                     "cell phone"
//               );

//             if (!found) {
//               setDetected(
//                 "Nothing"
//               );
//               setTasks([]);
//               return;
//             }

//             setDetected(
//               found.class
//             );

//             const [
//               x,
//               y,
//               width,
//               height,
//             ] = found.bbox;

//             // Green Detection Box

//             ctx.strokeStyle =
//               "lime";

//             ctx.lineWidth = 4;

//             ctx.strokeRect(
//               x,
//               y,
//               width,
//               height
//             );

//             // Equipment Name

//             ctx.fillStyle =
//               "lime";

//             ctx.font =
//               "20px Arial";

//             ctx.fillText(
//               `${found.class} (${(
//                 found.score *
//                 100
//               ).toFixed(0)}%)`,
//               x,
//               y > 20
//                 ? y - 5
//                 : y + 20
//             );

//             // AR Labels

//             ctx.font =
//               "18px Arial";

//             // LAPTOP

//             if (
//               found.class ===
//               "laptop"
//             ) {
//               setTasks([
//                 "Disconnect power",
//                 "Inspect screen",
//                 "Inspect keyboard",
//                 "Inspect ports",
//               ]);

//               ctx.fillStyle =
//                 "yellow";

//               ctx.fillText(
//                 "Screen",
//                 x +
//                   width * 0.25,
//                 y +
//                   height * 0.20
//               );

//               ctx.fillText(
//                 "Keyboard",
//                 x +
//                   width * 0.20,
//                 y +
//                   height * 0.70
//               );

//               ctx.fillText(
//                 "Ports",
//                 x +
//                   width * 0.75,
//                 y +
//                   height * 0.80
//               );
//             }

//             // CELL PHONE

//             if (
//               found.class ===
//               "cell phone"
//             ) {
//               setTasks([
//                 "Power off device",
//                 "Inspect camera",
//                 "Inspect buttons",
//                 "Inspect charging port",
//               ]);

//               ctx.fillStyle =
//                 "cyan";

//               ctx.fillText(
//                 "Camera",
//                 x +
//                   width * 0.15,
//                 y +
//                   height * 0.15
//               );

//               ctx.fillText(
//                 "Buttons",
//                 x +
//                   width * 0.15,
//                 y +
//                   height * 0.55
//               );

//               ctx.fillText(
//                 "Charging Port",
//                 x +
//                   width * 0.05,
//                 y +
//                   height * 0.95
//               );
//             }
//           },
//           500
//         );
//       } catch (err) {
//         console.error(err);
//       }
//     }

//     start();

//     return () => {
//       if (interval) {
//         clearInterval(
//           interval
//         );
//       }
//     };
//   }, []);

//   return (
//     <div>
//       <div
//         style={{
//           position: "relative",
//           width: "800px",
//           maxWidth: "100%",
//         }}
//       >
//         <video
//           ref={videoRef}
//           autoPlay
//           playsInline
//           muted
//           width={800}
//           style={{
//             width: "100%",
//             border:
//               "2px solid #ccc",
//             borderRadius: 8,
//           }}
//         />

//         <canvas
//           ref={canvasRef}
//           width={800}
//           height={600}
//           style={{
//             position: "absolute",
//             top: 0,
//             left: 0,
//             pointerEvents:
//               "none",
//           }}
//         />

//         {tasks.length > 0 && (
//           <ChecklistOverlay
//             items={tasks}
//           />
//         )}
//       </div>

//       <h2
//         style={{
//           marginTop: 20,
//         }}
//       >
//         Detected: {detected}
//       </h2>
//     </div>
//   );
// }


// "use client";

// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import ChecklistOverlay from "./ChecklistOverlay";

// export default function CameraFeed() {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const [detected, setDetected] =
//     useState("Nothing");

//   const [tasks, setTasks] = useState<
//     string[]
//   >([]);

//   const [lockedEquipment, setLockedEquipment] =
//     useState<string | null>(null);

//   const [inspectionStarted, setInspectionStarted] =
//     useState(false);

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function start() {
//       try {
//         const stream =
//           await navigator.mediaDevices.getUserMedia({
//             video: true,
//           });

//         if (videoRef.current) {
//           videoRef.current.srcObject =
//             stream;
//         }

//         const model =
//           await cocoSsd.load();

//         interval = setInterval(
//           async () => {
//             if (
//               !videoRef.current ||
//               !canvasRef.current
//             )
//               return;

//             const predictions =
//               await model.detect(
//                 videoRef.current
//               );

//             const ctx =
//               canvasRef.current.getContext(
//                 "2d"
//               );

//             if (!ctx) return;

//             ctx.clearRect(
//               0,
//               0,
//               canvasRef.current.width,
//               canvasRef.current.height
//             );

//             const found =
//               predictions.find(
//                 (p) =>
//                   p.class ===
//                     "laptop" ||
//                   p.class ===
//                     "cell phone"
//               );

//             // Keep checklist visible
//             // even if object disappears

//             if (!found) {
//               if (
//                 inspectionStarted
//               ) {
//                 setDetected(
//                   "Tracking Lost"
//                 );
//               }
//               return;
//             }

//             setDetected(
//               found.class
//             );

//             const [
//               x,
//               y,
//               width,
//               height,
//             ] = found.bbox;

//             // Detection Box

//             ctx.strokeStyle =
//               "lime";
//             ctx.lineWidth = 4;

//             ctx.strokeRect(
//               x,
//               y,
//               width,
//               height
//             );

//             // Label

//             ctx.fillStyle =
//               "lime";
//             ctx.font =
//               "20px Arial";

//             ctx.fillText(
//               `${found.class} (${(
//                 found.score *
//                 100
//               ).toFixed(0)}%)`,
//               x,
//               y > 20
//                 ? y - 5
//                 : y + 20
//             );

//             // First detection only

//             if (
//               !inspectionStarted
//             ) {
//               setInspectionStarted(
//                 true
//               );

//               if (
//                 found.class ===
//                 "laptop"
//               ) {
//                 setLockedEquipment(
//                   "Laptop"
//                 );

//                 setTasks([
//                   "Disconnect power",
//                   "Inspect screen",
//                   "Inspect keyboard",
//                   "Inspect ports",
//                 ]);
//               }

//               if (
//                 found.class ===
//                 "cell phone"
//               ) {
//                 setLockedEquipment(
//                   "Cell Phone"
//                 );

//                 setTasks([
//                   "Power off device",
//                   "Inspect camera",
//                   "Inspect buttons",
//                   "Inspect charging port",
//                 ]);
//               }
//             }

//             // AR Labels

//             ctx.font =
//               "18px Arial";

//             if (
//               found.class ===
//               "laptop"
//             ) {
//               ctx.fillStyle =
//                 "yellow";

//               ctx.fillText(
//                 "Screen",
//                 x +
//                   width * 0.25,
//                 y +
//                   height * 0.20
//               );

//               ctx.fillText(
//                 "Keyboard",
//                 x +
//                   width * 0.20,
//                 y +
//                   height * 0.70
//               );

//               ctx.fillText(
//                 "Ports",
//                 x +
//                   width * 0.75,
//                 y +
//                   height * 0.80
//               );
//             }

//             if (
//               found.class ===
//               "cell phone"
//             ) {
//               ctx.fillStyle =
//                 "cyan";

//               ctx.fillText(
//                 "Camera",
//                 x +
//                   width * 0.15,
//                 y +
//                   height * 0.15
//               );

//               ctx.fillText(
//                 "Buttons",
//                 x +
//                   width * 0.15,
//                 y +
//                   height * 0.55
//               );

//               ctx.fillText(
//                 "Charging Port",
//                 x +
//                   width * 0.05,
//                 y +
//                   height * 0.95
//               );
//             }
//           },
//           500
//         );
//       } catch (err) {
//         console.error(err);
//       }
//     }

//     start();

//     return () => {
//       if (interval)
//         clearInterval(
//           interval
//         );
//     };
//   }, [inspectionStarted]);

//   return (
//     <div>
//       <div
//         style={{
//           position:
//             "relative",
//           width: "800px",
//           maxWidth: "100%",
//         }}
//       >
//         <video
//           ref={videoRef}
//           autoPlay
//           playsInline
//           muted
//           width={800}
//           style={{
//             width: "100%",
//             border:
//               "2px solid #ccc",
//             borderRadius: 8,
//           }}
//         />

//         <canvas
//           ref={canvasRef}
//           width={800}
//           height={600}
//           style={{
//             position:
//               "absolute",
//             top: 0,
//             left: 0,
//             pointerEvents:
//               "none",
//           }}
//         />

//         {tasks.length > 0 && (
//           <ChecklistOverlay
//             items={tasks}
//             equipment={
//               lockedEquipment ||
//               ""
//             }
//           />
//         )}
//       </div>

//       <h2
//         style={{
//           marginTop: 20,
//         }}
//       >
//         Equipment:
//         {" "}
//         {lockedEquipment ||
//           detected}
//       </h2>

//       <p>
//         Status:
//         {" "}
//         {detected}
//       </p>

//       <button
//         onClick={() => {
//           setDetected(
//             "Nothing"
//           );
//           setTasks([]);
//           setLockedEquipment(
//             null
//           );
//           setInspectionStarted(
//             false
//           );
//         }}
//         style={{
//           marginTop: 10,
//           padding:
//             "10px 20px",
//           cursor: "pointer",
//         }}
//       >
//         Reset Inspection
//       </button>
//     </div>
//   );
// }







//modern website vibe: 
// "use client";

// import { useEffect, useRef, useState } from "react";
// import * as cocoSsd from "@tensorflow-models/coco-ssd";
// import "@tensorflow/tfjs";

// import ChecklistOverlay from "./ChecklistOverlay";

// export default function CameraFeed() {
//   const videoRef =
//     useRef<HTMLVideoElement>(null);

//   const canvasRef =
//     useRef<HTMLCanvasElement>(null);

//   const [detected, setDetected] =
//     useState("Nothing");

//   const [tasks, setTasks] =
//     useState<string[]>([]);

//   const [
//     lockedEquipment,
//     setLockedEquipment,
//   ] = useState<string | null>(null);

//   const [
//     inspectionStarted,
//     setInspectionStarted,
//   ] = useState(false);

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     async function start() {
//       try {
//         const stream =
//           await navigator.mediaDevices.getUserMedia({
//             video: true,
//           });

//         if (videoRef.current) {
//           videoRef.current.srcObject =
//             stream;
//         }

//         const model =
//           await cocoSsd.load();

//         interval = setInterval(
//           async () => {
//             if (
//               !videoRef.current ||
//               !canvasRef.current
//             )
//               return;

//             const predictions =
//               await model.detect(
//                 videoRef.current
//               );

//             const ctx =
//               canvasRef.current.getContext(
//                 "2d"
//               );

//             if (!ctx) return;

//             ctx.clearRect(
//               0,
//               0,
//               canvasRef.current.width,
//               canvasRef.current.height
//             );

//             const found =
//               predictions.find(
//                 (p) =>
//                   p.class ===
//                     "laptop" ||
//                   p.class ===
//                     "cell phone"
//               );

//             if (!found) {
//               if (
//                 inspectionStarted
//               ) {
//                 setDetected(
//                   "Tracking Lost"
//                 );
//               }
//               return;
//             }

//             setDetected(
//               found.class
//             );

//             const [
//               x,
//               y,
//               width,
//               height,
//             ] = found.bbox;

//             // Detection Box

//             ctx.strokeStyle =
//               "#22c55e";

//             ctx.lineWidth = 4;

//             ctx.strokeRect(
//               x,
//               y,
//               width,
//               height
//             );

//             // Equipment Label

//             ctx.fillStyle =
//               "#22c55e";

//             ctx.font =
//               "20px Arial";

//             ctx.fillText(
//               `${found.class} (${(
//                 found.score *
//                 100
//               ).toFixed(0)}%)`,
//               x,
//               y > 20
//                 ? y - 10
//                 : y + 25
//             );

//             // Lock inspection

//             if (
//               !inspectionStarted
//             ) {
//               setInspectionStarted(
//                 true
//               );

//               if (
//                 found.class ===
//                 "laptop"
//               ) {
//                 setLockedEquipment(
//                   "Laptop"
//                 );

//                 setTasks([
//                   "Disconnect power",
//                   "Inspect screen",
//                   "Inspect keyboard",
//                   "Inspect ports",
//                 ]);
//               }

//               if (
//                 found.class ===
//                 "cell phone"
//               ) {
//                 setLockedEquipment(
//                   "Cell Phone"
//                 );

//                 setTasks([
//                   "Power off device",
//                   "Inspect camera",
//                   "Inspect buttons",
//                   "Inspect charging port",
//                 ]);
//               }
//             }

//             // AR Labels

//             ctx.font =
//               "18px Arial";

//             if (
//               found.class ===
//               "laptop"
//             ) {
//               ctx.fillStyle =
//                 "#facc15";

//               ctx.fillText(
//                 "Screen",
//                 x +
//                   width * 0.25,
//                 y +
//                   height * 0.20
//               );

//               ctx.fillText(
//                 "Keyboard",
//                 x +
//                   width * 0.20,
//                 y +
//                   height * 0.70
//               );

//               ctx.fillText(
//                 "Ports",
//                 x +
//                   width * 0.75,
//                 y +
//                   height * 0.80
//               );
//             }

//             if (
//               found.class ===
//               "cell phone"
//             ) {
//               ctx.fillStyle =
//                 "#06b6d4";

//               ctx.fillText(
//                 "Camera",
//                 x +
//                   width * 0.15,
//                 y +
//                   height * 0.15
//               );

//               ctx.fillText(
//                 "Buttons",
//                 x +
//                   width * 0.15,
//                 y +
//                   height * 0.55
//               );

//               ctx.fillText(
//                 "Charging Port",
//                 x +
//                   width * 0.05,
//                 y +
//                   height * 0.95
//               );
//             }
//           },
//           500
//         );
//       } catch (err) {
//         console.error(err);
//       }
//     }

//     start();

//     return () => {
//       if (interval)
//         clearInterval(
//           interval
//         );
//     };
//   }, [inspectionStarted]);

//   return (
//     <div>
//       {/* Camera Card */}

//       <div
//         style={{
//           position: "relative",
//           width: "100%",
//           maxWidth: "1100px",
//           margin: "auto",
//           borderRadius: 20,
//           overflow: "hidden",
//           boxShadow:
//             "0 10px 40px rgba(0,0,0,0.4)",
//         }}
//       >
//         <video
//           ref={videoRef}
//           autoPlay
//           playsInline
//           muted
//           width={800}
//           style={{
//             width: "100%",
//             border:
//               "2px solid #334155",
//             borderRadius: 20,
//           }}
//         />

//         <canvas
//           ref={canvasRef}
//           width={800}
//           height={600}
//           style={{
//             position:
//               "absolute",
//             top: 0,
//             left: 0,
//             pointerEvents:
//               "none",
//             width: "100%",
//             height: "100%",
//           }}
//         />

//         {tasks.length > 0 && (
//           <ChecklistOverlay
//             items={tasks}
//             equipment={
//               lockedEquipment ||
//               ""
//             }
//           />
//         )}
//       </div>

//       {/* Equipment Dashboard */}

//       <div
//         style={{
//           marginTop: 20,
//           background:
//             "#1e293b",
//           color: "white",
//           padding: 25,
//           borderRadius: 20,
//           display: "flex",
//           justifyContent:
//             "space-between",
//           alignItems:
//             "center",
//           flexWrap: "wrap",
//           gap: 20,
//         }}
//       >
//         <div>
//           <h2
//             style={{
//               margin: 0,
//             }}
//           >
//             {lockedEquipment ||
//               "No Equipment"}
//           </h2>

//           <p
//             style={{
//               color:
//                 "#94a3b8",
//               marginTop: 8,
//             }}
//           >
//             AI Equipment Detection
//           </p>
//         </div>

//         <div>
//           <span
//             style={{
//               background:
//                 detected ===
//                 "Tracking Lost"
//                   ? "#ef4444"
//                   : "#22c55e",

//               color: "white",

//               padding:
//                 "8px 16px",

//               borderRadius:
//                 999,

//               fontWeight:
//                 "bold",
//             }}
//           >
//             {detected}
//           </span>
//         </div>

//         <button
//           onClick={() => {
//             setDetected(
//               "Nothing"
//             );

//             setTasks([]);

//             setLockedEquipment(
//               null
//             );

//             setInspectionStarted(
//               false
//             );
//           }}
//           style={{
//             background:
//               "#22c55e",

//             border: "none",

//             color: "white",

//             padding:
//               "12px 20px",

//             borderRadius:
//               12,

//             cursor: "pointer",

//             fontWeight:
//               "bold",
//           }}
//         >
//           Reset Inspection
//         </button>
//       </div>
//     </div>
//   );
// }












"use client";

import { useEffect, useRef, useState } from "react";
import * as cocoSsd from "@tensorflow-models/coco-ssd";
import "@tensorflow/tfjs";

import ChecklistOverlay from "./ChecklistOverlay";
import ChatBot from "./ChatBot";

export default function CameraFeed() {
  const videoRef =
    useRef<HTMLVideoElement>(null);

  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  const [detected, setDetected] =
    useState("Nothing");

  const [tasks, setTasks] =
    useState<string[]>([]);

  const [
    lockedEquipment,
    setLockedEquipment,
  ] = useState<string | null>(null);

  const [
    inspectionStarted,
    setInspectionStarted,
  ] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    async function start() {
      try {
        const stream =
          await navigator.mediaDevices.getUserMedia({
            video: true,
          });

        if (videoRef.current) {
          videoRef.current.srcObject =
            stream;
        }

        const model =
          await cocoSsd.load();

        interval = setInterval(
          async () => {
            if (
              !videoRef.current ||
              !canvasRef.current
            )
              return;

            const predictions =
              await model.detect(
                videoRef.current
              );

            const ctx =
              canvasRef.current.getContext(
                "2d"
              );

            if (!ctx) return;

            ctx.clearRect(
              0,
              0,
              canvasRef.current.width,
              canvasRef.current.height
            );

            const found =
              predictions.find(
                (p) =>
                  p.class === "laptop" ||
                  p.class === "cell phone"
              );

            if (!found) {
              if (inspectionStarted) {
                setDetected("Tracking Lost");
              }
              return;
            }

            setDetected(found.class);

            const [
              x,
              y,
              width,
              height,
            ] = found.bbox;

            ctx.strokeStyle = "#22c55e";
            ctx.lineWidth = 4;

            ctx.strokeRect(
              x,
              y,
              width,
              height
            );

            ctx.fillStyle = "#22c55e";
            ctx.font = "20px Arial";

            ctx.fillText(
              `${found.class} (${(
                found.score * 100
              ).toFixed(0)}%)`,
              x,
              y > 20
                ? y - 10
                : y + 25
            );

            if (!inspectionStarted) {
              setInspectionStarted(true);

              if (
                found.class === "laptop"
              ) {
                setLockedEquipment(
                  "Laptop"
                );

                setTasks([
                  "Disconnect power",
                  "Inspect screen",
                  "Inspect keyboard",
                  "Inspect ports",
                ]);
              }

              if (
                found.class ===
                "cell phone"
              ) {
                setLockedEquipment(
                  "Cell Phone"
                );

                setTasks([
                  "Power off device",
                  "Inspect camera",
                  "Inspect buttons",
                  "Inspect charging port",
                ]);
              }
            }

            ctx.font = "18px Arial";

            if (
              found.class === "laptop"
            ) {
              ctx.fillStyle =
                "#facc15";

              ctx.fillText(
                "Screen",
                x + width * 0.25,
                y + height * 0.2
              );

              ctx.fillText(
                "Keyboard",
                x + width * 0.2,
                y + height * 0.7
              );

              ctx.fillText(
                "Ports",
                x + width * 0.75,
                y + height * 0.8
              );
            }

            if (
              found.class ===
              "cell phone"
            ) {
              ctx.fillStyle =
                "#06b6d4";

              ctx.fillText(
                "Camera",
                x + width * 0.15,
                y + height * 0.15
              );

              ctx.fillText(
                "Buttons",
                x + width * 0.15,
                y + height * 0.55
              );

              ctx.fillText(
                "Charging Port",
                x + width * 0.05,
                y + height * 0.95
              );
            }
          },
          500
        );
      } catch (err) {
        console.error(err);
      }
    }

    start();

    return () => {
      if (interval)
        clearInterval(interval);
    };
  }, [inspectionStarted]);

  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Camera */}

      <div
        style={{
          position: "relative",
          width: "100%",
          flex: 1,
          minHeight: 0,
          borderRadius: 16,
          overflow: "hidden",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.3)",
        }}
      >
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          style={{
            width: "100%",
            height: "52vh",
            objectFit: "cover",
            border:
              "2px solid #334155",
            borderRadius: 16,
          }}
        />

        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "52vh",
            pointerEvents: "none",
          }}
        />

        {tasks.length > 0 && (
          <ChecklistOverlay
            items={tasks}
            equipment={
              lockedEquipment || ""
            }
          />
        )}
      </div>

      {/* Bottom Status Panel */}

      <div
        style={{
          marginTop: 8,
          background: "#1e293b",
          color: "white",
          padding: 14,
          borderRadius: 16,
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 22,
            }}
          >
            {lockedEquipment ||
              "No Equipment"}
          </h2>

          <p
            style={{
              color: "#94a3b8",
              marginTop: 4,
              marginBottom: 0,
              fontSize: 13,
            }}
          >
            AI Equipment Detection
          </p>
        </div>

        <span
          style={{
            background:
              detected ===
              "Tracking Lost"
                ? "#ef4444"
                : "#22c55e",
            color: "white",
            padding: "6px 14px",
            borderRadius: 999,
            fontWeight: "bold",
            fontSize: 14,
          }}
        >
          {detected}
        </span>
      </div>
    </div>
  );
}









// return (
//   <div
//     style={{
//       height: "100%",
//       display: "flex",
//       flexDirection: "column",
//     }}
//   >
//     {/* Camera */}

//     <div
//       style={{
//         position: "relative",
//         width: "100%",
//         flex: 1,
//         minHeight: 0,
//         borderRadius: 16,
//         overflow: "hidden",
//         boxShadow:
//           "0 10px 30px rgba(0,0,0,0.3)",
//       }}
//     >
//       <video
//         ref={videoRef}
//         autoPlay
//         playsInline
//         muted
//         style={{
//           width: "100%",
//           height: "52vh",
//           objectFit: "cover",
//           border: "2px solid #334155",
//           borderRadius: 16,
//         }}
//       />

//       <canvas
//         ref={canvasRef}
//         width={1280}
//         height={720}
//         style={{
//           position: "absolute",
//           top: 0,
//           left: 0,
//           width: "100%",
//           height: "52vh",
//           pointerEvents: "none",
//         }}
//       />

//       {tasks.length > 0 && (
//         <ChecklistOverlay
//           items={tasks}
//           equipment={lockedEquipment || ""}
//         />
//       )}
//     </div>

//     {/* Bottom Status Panel */}

//     <div
//       style={{
//         marginTop: 8,
//         background: "#1e293b",
//         color: "white",
//         padding: 14,
//         borderRadius: 16,
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         gap: 12,
//       }}
//     >
//       <div>
//         <h2
//           style={{
//             margin: 0,
//             fontSize: 22,
//           }}
//         >
//           {lockedEquipment || "No Equipment"}
//         </h2>

//         <p
//           style={{
//             color: "#94a3b8",
//             marginTop: 4,
//             marginBottom: 0,
//             fontSize: 13,
//           }}
//         >
//           AI Equipment Detection
//         </p>
//       </div>

//       <span
//         style={{
//           background:
//             detected === "Tracking Lost"
//               ? "#ef4444"
//               : "#22c55e",
//           color: "white",
//           padding: "6px 14px",
//           borderRadius: 999,
//           fontWeight: "bold",
//           fontSize: 14,
//         }}
//       >
//         {detected}
//       </span>
//     </div>

//     {/* ChatBot */}

//     <ChatBot equipment={lockedEquipment} />
//   </div>
// );