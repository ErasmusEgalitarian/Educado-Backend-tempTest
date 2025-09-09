export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateUserData {
  email: string
  name: string
  firebaseUid: string
}

export interface UpdateUserData {
  name?: string
  email?: string
}
