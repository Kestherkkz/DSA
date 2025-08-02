class QueueNode<T> {
    value: T
    next: QueueNode<T> | null

    constructor(value: T) {
        this.value = value
        this.next =  null
    }
}

class Queue<T> {
    first : QueueNode<T> | null
    last : QueueNode<T> | null
    length : number

    constructor() {
      this.first = null
      this.last = null
      this.length = 0
    }

    enQueue(value : T) {
    const newNode = new QueueNode<T>(value)
     const formerLast = this.last

    if(this.isEmpty()) {
      this.first = newNode
      this.last = newNode
    }
    else{
        this.last!.next =  newNode 
        this.last = newNode
    }
    this.length++
    return formerLast
    }

    deQueue() {
        if (this.isEmpty()) {
            return `The Queue is Empty`
        }

        const formerFirst = this.first
        this.first = this.first!.next
        this.length--

     if (this.length === 0) {
        this.last = null;
     }
        return formerFirst
    }

    isEmpty() {
        return this.length === 0;
    }
}

const KKZ = new Queue
KKZ.enQueue(2)
KKZ.enQueue(3)
KKZ.enQueue(5)
console.log(KKZ)
KKZ.deQueue()
console.log(KKZ)