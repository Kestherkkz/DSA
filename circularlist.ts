class CNode<T> {
    data: T;
    next: CNode<T> | null = null;

    constructor(data: T) {
        this.data = data;
    }
}

class CircularLinkedList<T> {
    head: CNode<T> | null = null;

    add(value: T) {
        const newNode = new CNode(value);
        if (!this.head) {
            this.head = newNode;
            newNode.next = this.head;
        } else {
            let current = this.head;
            while (current.next !== this.head) {
                current = current.next!;
            }
            current.next = newNode;
            newNode.next = this.head;
        }
    }

    delete(position: number) {
    if (!this.head) {
        console.log("This List is empty");
        return;
    }

    // Deleting the head
    if (position === 0) {
        if (this.head.next === this.head) {
            // Only one node
            this.head = null;
        } else {
            let last = this.head;
            while (last.next !== this.head) {
                last = last.next!;
            }
            last.next = this.head.next;
            this.head = this.head.next;
        }
        return;
    }

    // Deleting at a specific position
    let current = this.head;
    let previous: CNode<T> | null = null;
    let index = 0;

    while (index < position) {
        if (current.next === this.head) {
            console.log("Error: position out of bounds");
            return;
        }
        previous = current;
        current = current.next!;
        index++;
    }

    if (previous) {
        previous.next = current.next;
    }
  }

    print() {
        if (!this.head) return;

        let current = this.head;
        do {
            console.log(current.data);
            current = current.next!;
        } while (current !== this.head);
    }
}