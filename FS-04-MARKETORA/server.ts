import { createApp } from './app.js'

const port = Number(process.env.API_PORT ?? 4000)
const app = createApp()
app.listen(port, '0.0.0.0', () => {
  console.log(`MARKETORA API listening on ${port}`)
})
