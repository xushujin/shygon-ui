let currentZ = 1000

export function nextZIndex(): number {
  currentZ += 2
  return currentZ
}

export function setInitialZIndex(base: number): void {
  if (base > currentZ) currentZ = base
}
