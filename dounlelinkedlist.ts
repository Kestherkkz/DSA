class Lnode<T>{
    prev: Lnode<T> | null = null
    data: T | null
    next: Lnode<T> | null = null

    constructor(val: T){
        this.data = val
    }

}

class DoubleLinkedList<T>{
    head: Lnode<T> | null = null
    
    add(newValue: T){
        let newNode = new Lnode(newValue)

        if(!this.head){
            this.head = newNode
            return
        }

        let currNode = this.head
        while(currNode.next !== null){
            currNode = currNode.next
        }
        
        currNode.next = newNode
        newNode.prev = currNode;
    }

    addAtPosition(val: T, position: number) {
    const newNode = new Lnode(val);

    if (position <= 0 || !this.head) {
        if (this.head) {
            this.head.prev = newNode;
            newNode.next = this.head;
        }
        this.head = newNode;
        return;
    }

    let current = this.head;
    let index = 0;

    while (current.next && index < position - 1) {
        current = current.next;
        index++;
    }

    newNode.next = current.next;
    newNode.prev = current;

    if (current.next) {
        current.next.prev = newNode;
    }

    current.next = newNode;
    newNode.prev = current;
 }
 
  delete(val: T) {
    if (!this.head) return;

    let current: Lnode<T> | null = this.head;

    if (current.data === val) {
        this.head = current.next;
        if (this.head) {
            this.head.prev = null;
        }
        return;
    }

    while (current) {
        if (current.data === val) {
            if (current.prev) {
                current.prev.next = current.next;
            }
            if (current.next) {
                current.next.prev = current.prev;
            }
            return;
        }
        current = current.next;
    }
}
}

///////////////////////////////////////////////////////

class DoublyLinkedListNode {
    value: number;
    next: null | DoublyLinkedListNode;
    prev: null | DoublyLinkedListNode

    constructor(value: number) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
    head: DoublyLinkedListNode;
    tail: DoublyLinkedListNode;
    length: number;

    constructor(value: number) {
        this.head = new DoublyLinkedListNode(value);
        this.tail = this.head;
        this.length = 1;
    }

    append(value: number) {
        const newNode = new DoublyLinkedListNode(value);
        this.tail.next = newNode;
        newNode.prev =this.tail;
        this.tail = newNode;
        this.length++
    }

    prepend(value: number) {
        const newNode = new DoublyLinkedListNode(value);
        newNode.next = this.head;
        this.head.prev = newNode;
        this.head = newNode;
        this.length++
    }

    traverseToIndex(index: number) {
        let counter = 0;
        let currentNode = this.head;

        while(counter !== index) {
            currentNode = currentNode.next as DoublyLinkedListNode;
            counter++
        }

        return currentNode
    }

    remove(index: number) {
        const prevNode = this.traverseToIndex(index - 1);
        const nodeToDelete = prevNode.next;
        const holdingNode = nodeToDelete?.next;
        prevNode.next = holdingNode as DoublyLinkedListNode;
        holdingNode && (holdingNode.prev = prevNode);
        this.length--;
    }

    insert(index: number, value: number) {
        if(index >= this.length ) {
            this.append(value);
            return;
        }

        const newNode = new DoublyLinkedListNode(value);
        const prevNode = this.traverseToIndex(index-1);
        const holdingNode = prevNode.next;
        prevNode.next = newNode;
        newNode.prev = prevNode;
        newNode.next = holdingNode;
        holdingNode && (holdingNode.prev = newNode);
        this.length++;
    }
}