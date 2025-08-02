export function getFirst(array: number[], i : number): number | undefined {
  return array[i]
}

 export function printAll(array: number[]): void {
  for (let i of array) {
    console.log(i)
  }
}

export function numberSearch(array: number[], target: number): number | undefined {
  let left = 0
  let right = array.length - 1

  while (left <= right) {
    const mid = Math.floor((left + right) / 2)

    if (array[mid] === target) {
      return mid
    } else if (array[mid] < target) {
      left = mid + 1
    } else {
      right = mid - 1
    }
  }
  return undefined
}