import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import socketIoPlugin from './plugins/socket.io.plugin.js'
import socketEvents from './socket_event/index.js'

export default defineConfig({
  plugins: [
    vue(),
    socketIoPlugin({
      socketEvents
    })
  ],
  server: {
    port: 3000,
    host: true
  }
})
