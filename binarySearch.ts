interface Result  {
    numOfItr : number
    idx : number
}

function binarySearch(input: number[], target: number): Result{
    let highIdx = input.length - 1
    let lowIdx = 0
    let midIdx : number

    for (let i = 0; i <= input.length; i++){
        midIdx = Math.floor((lowIdx + highIdx) / 2)
        const midelement = input[midIdx]
 
        if (midelement == target){
            return { numOfItr: i + 1, idx: midIdx}
        }else if (midelement < target){
            lowIdx = midIdx + 1
        }else if (midelement > target){
            highIdx = midIdx - 1
        }
    }
    return { numOfItr: -1, idx: -1}
}

const sortedScores = [50, 68, 79, 80, 84, 90]
const item = 0
const itemIdx = binarySearch(sortedScores, item)
console.log(itemIdx)