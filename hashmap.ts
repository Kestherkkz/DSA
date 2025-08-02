// Hashmap helps you store key and values
class ListNode {
    value: any;
    next: ListNode | null;
    prev: ListNode | null; 

    constructor(value: any) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class HashMap {
    private size: number;
    private buckets: [string, ListNode][][];

    constructor(size = 16) {
        this.size = size;
        this.buckets = new Array(size).fill(null).map(() => []);
    }

    private hash(key: string): number {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash + key.charCodeAt(i) * i) % this.size;
        }
        return hash;
    }

    set(key: string, node: ListNode): void {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            const [existingKey, head] = bucket[i];
            if (existingKey === key) {
                node.next = head;
                head.prev = node;
                bucket[i][1] = node;
                return
            }
        }
        bucket.push([key, node]); // Add new key-value pair
    }

    get(key: string): ListNode | undefined {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (const [existingKey, value] of bucket) {
            if (existingKey === key) {
                return value;
            }
        }

        return undefined;
    }

    remove(key: string): void {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i, 1);
                return;
            }
        }
    }

    removeValue(key: string, value: any): string {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                let current = bucket[i][1];

                while (current) {
                    if (current.value === value) {
                        if (current.prev) {
                            current.prev.next = current.next;
                        } else {
                            // Removing the head node
                            bucket[i][1] = current.next as ListNode;
                        }

                        if (current.next) {
                            current.next.prev = current.prev;
                        }

                        return `${value} has been removed`;
                    }
                    current = current.next as ListNode;
                }
            }
        }
        return `${value} not found`;
    }

    has(key: string): boolean {
        return this.get(key) !== undefined;
    }

    print(): void {
        for (let i = 0; i < this.size; i++) {
            const bucket = this.buckets[i];
            if (bucket.length > 0) {
                console.log(`Bucket ${i}:`);
                for (const [key, head] of bucket) {
                    const values: any[] = [];
                    let current = head;
                    while (current) {
                        values.push(current.value);
                        current = current.next as ListNode;
                    }
                    console.log(`${key}: [${values.join(" -> ")}]`);
                }
            }
        }
    }
}

const Kkz = new HashMap();
const node1 = new ListNode("apple");
const node2 = new ListNode("banana");
const node3 = new ListNode("cherry");
Kkz.set("fruits", node1);     
Kkz.set("fruits", node2);    
Kkz.set("fruits", node3);
console.log(Kkz.get("fruits"));
console.log(Kkz.removeValue("fruits", "banana")); 
console.log(Kkz.get("fruits"));

// Without Collision
class HashMaps {
    private size: number;
    private buckets: [string, any][][];

    constructor(size = 16) {
        this.size = size;
        this.buckets = new Array(size).fill(null).map(() => []);
    }

    private hash(key: string): number {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash + key.charCodeAt(i) * i) % this.size;
        }
        return hash;
    }

    set(key: string, value: any): void {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            const [existingKey, _] = bucket[i];
            if (existingKey === key) {
                bucket[i][1] = value; 
                return;
            }
        }

        bucket.push([key, value]); 
    }

    get(key: string): any {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            const [existingKey, value] = bucket[i];
            if (existingKey === key) {
                return value;
            }
        }

        return undefined;
    }

    remove(key: string): void {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i, 1); 
                return;
            }
        }
    }

    has(key: string): boolean {
        return this.get(key) !== undefined;
    }
}