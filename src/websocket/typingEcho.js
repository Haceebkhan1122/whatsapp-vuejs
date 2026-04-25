import Echo from 'laravel-echo'
import io from 'socket.io-client'


const SOCKET_URL = import.meta.env.VITE_HOST_URL

// Explicitly pass the socket.io client to Echo
const typingEcho = new Echo({
  broadcaster: 'socket.io',
  path: '/socket-server/socket.io/',
  host: SOCKET_URL, // 🔗 Your backend socket server
  client: io, // ✅ Crucial for Echo v2+
  transports: ['websocket'], // ✅ Ensure WebSocket only
  forceTLS: true, // ✅ Set false if using custom self-hosted SSL
  secure: true, // ✅ Required for HTTPS
  rejectUnauthorized: false, // ❗ Only use if self-signed SSL certificate is causing SSL issues
})

export default typingEcho
