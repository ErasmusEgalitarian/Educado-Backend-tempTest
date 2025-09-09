// Password constraints
export const PASSWORD_CONSTRAINTS = {
  MIN_LENGTH: 8,
  MAX_LENGTH: 128,
  REQUIRE_UPPERCASE: true,
  REQUIRE_LOWERCASE: true,
  REQUIRE_NUMBERS: true,
  REQUIRE_SPECIAL_CHARS: true,
} as const

// Username constraints
export const USERNAME_CONSTRAINTS = {
  MIN_LENGTH: 3,
  MAX_LENGTH: 30,
  PATTERN: /^[a-zA-Z0-9_]+$/,
  RESERVED_NAMES: ["admin", "root", "system", "api", "www", "mail", "support"],
} as const

// Email constraints
export const EMAIL_CONSTRAINTS = {
  MAX_LENGTH: 254,
  PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const

// Name constraints
export const NAME_CONSTRAINTS = {
  MIN_LENGTH: 1,
  MAX_LENGTH: 50,
  PATTERN: /^[a-zA-Z\s'-]+$/,
} as const

// Pagination constraints
export const PAGINATION_CONSTRAINTS = {
  MIN_PAGE: 1,
  MAX_LIMIT: 100,
  DEFAULT_LIMIT: 20,
} as const

// File upload constraints
export const FILE_CONSTRAINTS = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ["image/jpeg", "image/png", "image/webp"],
  MAX_FILENAME_LENGTH: 255,
} as const
