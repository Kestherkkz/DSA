class LNode {
    value: number;
    next : LNode | null ;

    constructor (value : number) {
        this.value = value;
        this.next = null
    }
}

class LinkedList {
    head : LNode | null

    constructor(initialValue : number) {
        const newNode = new LNode(initialValue);
        this.head = newNode;
    }

    add(value : number) {
        const newNode = new LNode(value)

        let currentNode = this.head
       
       if (!currentNode) {
           this.head = newNode;
           return
        }

        while ( currentNode.next !== null ) {
            currentNode = currentNode.next
        }
        currentNode.next = newNode
    }

    addAtPosition(value : number, position : number) {
        const newNode = new LNode(value)

        if (position <= 0 || !this.head ) {
        newNode.next = this.head;
        this.head = newNode;
        return;
        }

        let current = this.head
        let idx = 0

        while ( current.next && idx < position - 1 ) {
            current = current.next
            idx++
        }
        newNode.next = current.next 
        current.next = newNode
    }

    delete(value: number ) {
        if (!this.head) return;

        let current = this.head
        if ( current.value === value ) {
          this.head = current.next 
        }

        while ( current.next && current.next.value !== value ) {
            current = current.next
        }
       if (current.next && current.next.value === value) {
            current.next = current.next.next;
        }
    }
}


// USING TAIL AND OTHERS 


class SinglyLinkedListNode {
    value : number
    next : null | SinglyLinkedListNode

    constructor(value : number) {
        this.value = value
        this.next = null
    }
}

class SinglyLinkedList {
    head : SinglyLinkedListNode 
    tail : SinglyLinkedListNode
    private length : number

    constructor (value : number) {
        this.head = new SinglyLinkedListNode(value)
        this.tail = this.head
        this.length = 1
    }

    append(val : number) {
      const newNode = new SinglyLinkedListNode(val)
      this.tail.next = newNode
      this.tail = newNode
      this.length++
    }

    prepend(val : number) {
     const newNode = new SinglyLinkedListNode(val)
     newNode.next = this.head
     this.head = newNode
     this.length++
    }

    insertion(index: number, value: number) {
     if (index >= this.length) {
        this.append(value)
     }
    if ( index === 0 ) {
        this.prepend(value)
    }
    const newNode = new SinglyLinkedListNode(value)
    const nodeBeforeIndex = this.tranverseToIndex(index -1)
    const nodeAtIndex = nodeBeforeIndex.next;
    
    nodeBeforeIndex.next = newNode;
    newNode.next = nodeAtIndex;
    this.length++
    }

    tranverseToIndex(index: number) {
        let counter = 0;
        let currentNode = this.head

        while( counter !== index ) {
            currentNode = currentNode.next as SinglyLinkedListNode
            counter++
        }
        return currentNode
    }

    delete(index: number) {
        if (index < 0 || index > this.length ) {
            console.log(`Out Of Bound`) 
            return;
        }

        if (index === 0) {
            this.head = this.head.next as SinglyLinkedListNode
        }
        else {
            const nodeBeforeIndex = this.tranverseToIndex(index - 1)
            const nodeToDelete = nodeBeforeIndex.next
            nodeBeforeIndex.next = nodeToDelete!.next
        }
        this.length--
    }

    reverse() {
        if(!this.head.next) {
            return this.head
        }

        let first = this.head
        this.tail = this.head
        let second = first.next

        while(second) {
            const temp = second.next;
            second.next = first
            first = second
            second = temp
        }
        this.head.next = null
        this.head = first
    }
}