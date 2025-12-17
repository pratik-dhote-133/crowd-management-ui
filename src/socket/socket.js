// import { io } from "socket.io-client";

// // NOTE: Backend socket URL (simulated)
// const SOCKET_URL = "https://hiring-dev.internal.kloudspot.com";

// export const socket = io(SOCKET_URL, {
//   transports: ["websocket"],
//   autoConnect: false, // important
// });
import { io } from "socket.io-client";

export const socket = io("https://hiring-dev.internal.kloudspot.com", {
  transports: ["websocket"],
  autoConnect: true,
});

// 👇 TEMPORARY DEBUG ONLY
if (import.meta.env.DEV) {
  window.socket = socket;
}
