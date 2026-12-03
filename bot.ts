import { ExpressReceiver } from '@slack/bolt'
import { createApp } from './src/app'
import { config } from './src/config'

;(async () => {
  if (config.appToken) {
    // Socket Mode: no inbound HTTP port is needed.
    const app = createApp({ ...config, socketMode: true })
    await app.start()
    console.log('⚡️ Bolt app is running in Socket Mode!')
  } else {
    const receiver = new ExpressReceiver({
      signingSecret: config.signingSecret,
    })
    receiver.router.get('/', (_, res) => {
      res.send('ok')
    })
    const app = createApp({ ...config, receiver })
    await app.start(config.port)
    console.log(`⚡️ Bolt app is running @ ${config.port}!`)
  }
})()
