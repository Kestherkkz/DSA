// Using ARRAY
interface IStack<T>{
    push(item: T): void
    pop(): T | undefined
    peek(): T | undefined
    size(): number
}

class Stack<T> implements IStack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
        console.log(`${item} has been added`)
        return;
    }

    pop(): T | undefined {
        if(this.items === null) {
            console.log(`${this.items} is empty`)
            return
        }
        return this.items.pop();
    }

    peek(): T | undefined {
        return this.items[this.items.length - 1];
    }

    size(): number {
        return this.items.length;
    }
}


/////////////////////////////// Using singly linked list


class StackNode<T> {
    value : T
    next : StackNode<T> | null

    constructor(value: T) {
        this.value = value
        this.next = null
    }
}

class Stacks<T> {
    top: StackNode<T> | null
    bottom: StackNode<T> | null
    private length : number

    constructor() {
        this.top = null
        this.bottom = null
        this.length = 0
    }

    push (value: T) {
        const newNode = new StackNode(value)

        if (this.isEmpty()) {
            this.top = newNode
            this.bottom = newNode
        }
        else {
            newNode.next = this.top
            this.top = newNode
        }
        this.length++
    }

    peek() {
        if(this.isEmpty()) {
            console.log(`This Stack is Empty`)
        }
        return this.top?.value 
    }

    pop() {
        if(this.isEmpty()) {
            console.log(`This Stack is Empty`)
        }
        const popped = this.top
        if(!this.top) {
            this.bottom = null
        }
        this.top = this.top!.next || null
        this.length--
        return popped;
    }

    isEmpty() {
        return this.length === 0
    }
}