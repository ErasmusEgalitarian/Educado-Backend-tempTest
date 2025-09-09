import { getStorage } from "firebase-admin/storage"
import { firebaseApp } from "./config"

export const firebaseStorage = getStorage(firebaseApp)

export class StorageService {
  private bucket = firebaseStorage.bucket()

  async uploadFile(file: Buffer, fileName: string, contentType: string): Promise<string> {
    const fileRef = this.bucket.file(fileName)

    await fileRef.save(file, {
      metadata: {
        contentType,
      },
    })

    // Make file publicly accessible
    await fileRef.makePublic()

    return `https://storage.googleapis.com/${this.bucket.name}/${fileName}`
  }

  async deleteFile(fileName: string): Promise<void> {
    const fileRef = this.bucket.file(fileName)
    await fileRef.delete()
  }

  async getSignedUrl(fileName: string, expiresIn = 3600): Promise<string> {
    const fileRef = this.bucket.file(fileName)
    const [url] = await fileRef.getSignedUrl({
      action: "read",
      expires: Date.now() + expiresIn * 1000,
    })

    return url
  }
}
