import dns from 'node:dns'
import mongoose from 'mongoose'

dns.setServers(['1.1.1.1', '8.8.8.8'])

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
    })

    console.log(`MongoDB connected: ${connection.connection.host}`)
  } catch (error) {
    console.error('MongoDB connection failed')
    console.error('Name:', error.name)
    console.error('Message:', error.message)

    if (error.reason?.servers) {
      console.error('\nServer errors:')

      for (const [address, server] of error.reason.servers) {
        console.error(`\n${address}`)
        console.error('Type:', server.type)
        console.error('Error:', server.error?.name)
        console.error('Error message:', server.error?.message)
        console.error('Error code:', server.error?.code)
      }
    }

    process.exit(1)
  }
}

export default connectDB