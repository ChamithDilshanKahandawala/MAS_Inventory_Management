import axios from 'axios';

// Your Mac's local IP address — phone/emulator uses this to reach the backend.
// Update this if your IP changes (run `ipconfig getifaddr en0` on your Mac).
const BASE_URL = 'http://172.20.10.3:5001';

// Default role. Change to 'admin' to see buying prices.
// In a real app, this would come from your auth system / secure storage.
const USER_ROLE: 'admin' | 'staff' = 'admin';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-user-role': USER_ROLE,
  },
  timeout: 10000,
});

export { USER_ROLE };
export default api;
