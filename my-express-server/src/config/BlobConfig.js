import { BlobServiceClient } from '@azure/storage-blob'
import dotenv from 'dotenv'

dotenv.config()

const AZURE_STORAGE_CONNECTION_STRING =
  process.env.AZURE_STORAGE_CONNECTION_STRING
const CONTAINER_NAME = 'container1' // your container name

if (!AZURE_STORAGE_CONNECTION_STRING) {
  throw new Error('Azure Storage connection string not found in env!')
}

const blobServiceClient = BlobServiceClient.fromConnectionString(
  AZURE_STORAGE_CONNECTION_STRING,
)
const containerClient = blobServiceClient.getContainerClient(CONTAINER_NAME)

export { containerClient }
