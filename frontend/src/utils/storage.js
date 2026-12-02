/**
 * Safe wrapper around browser localStorage for reading and writing JSON data.
 */
export function loadFromStorage(key, fallbackValue) {
  try {
    const rawValue = window.localStorage.getItem(key)
    if (rawValue === null) {
      return fallbackValue
    }
    return JSON.parse(rawValue)
  } catch (error) {
    console.warn(`Failed to read "${key}" from localStorage:`, error)
    return fallbackValue
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.warn(`Failed to save "${key}" to localStorage:`, error)
  }
}

export function removeFromStorage(key) {
  try {
    window.localStorage.removeItem(key)
  } catch (error) {
    console.warn(`Failed to remove "${key}" from localStorage:`, error)
  }
}
