function bubbleSort(arr: number[], n: number): number[] {
    let temp: number;
    let swapped: boolean;

    for (let i = 0; i < n - 1; i++) {
        swapped = false;

        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    return [];
}

function selectionSort(arr: number[]) : number[] {
    let n = arr.length
    let temp : number
    let swapped: boolean

    for(let i = 0; i < n - 1; i++){
        let minIdx = i
        swapped = false

        for(let j = i; j < n - 1; j++){
            if(arr[minIdx] > arr[j]){
                minIdx = j
            }
        }

        temp = arr[i]
        arr[i] = arr[minIdx]
        arr[minIdx] = temp
        swapped = true;
    }
    return []
}

function insertionSort(arr: number[]): number[] {
    for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;


        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j]
            j--
        }
        arr[j + 1] = key;
    }
    return []
}

function mergeSort(arr: number[]): number[] {
    if (arr.length <= 1) return arr

    const mid = Math.floor(arr.length / 2)
    const left = mergeSort(arr.slice(0, mid))
    const right = mergeSort(arr.slice(mid))

    function merge(left: number[], right: number[]): number[] {
    const result: number[] = []
    let i = 0, j = 0

    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i])
            i++
        } else {
            result.push(right[j])
            j++
        }
    }
    return result.concat(left.slice(i)).concat(right.slice(j))
    }
    return merge(left, right)
}

function quickSort(arr: number[]): number[] {
    if (arr.length <= 1) return arr

    const pivot = arr[arr.length - 1] 
    const left: number[] = []
    const right: number[] = []

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i])
        } else {
            right.push(arr[i])
        }
    }
    return [...quickSort(left), pivot, ...quickSort(right)];
}