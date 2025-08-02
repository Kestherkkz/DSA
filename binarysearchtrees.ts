class BSTNode<T> {
    val : T
    left : BSTNode<T> | null
    right : BSTNode<T> | null

   constructor(val : T, left : BSTNode<T> | null = null, right: BSTNode<T> | null = null) {
    this.val = val
    this.left = left
    this.right = right
   }
}

class BST {
    root : BSTNode<number> | null
    constructor(root: BSTNode<number> | null = null) {
        this.root = root
    }

    addNode(val : number){
        let head = this.root
        const node = new BSTNode(val)

        if (head === null){
            this.root = node
            return
        }

        while(head) {
            if (val < head.val) {
                if(head.left === null){
                    head.left = node
                    return
                }
                else {
                    head = head.left
                    continue
                }
            }

           else if (val > head.val) {
               if (head.right === null) {
                head.right = node
                return
               }
               else {
                head = head.right
               }
            }
            else return
        }
    }

    search(val : number) : BSTNode<number> | null {
        let head = this.root
        if (head === null) { return null}

     while (head !== null) {
        if (val === head.val) {
            return head
        } else if (val < head.val) {
            head = head.left
        } else {
            head = head.right
        }
      }
     return null
    }

    delete(root : BSTNode<number> | null, val : number) : BSTNode<number> | null {
        if (root === null) return null

        if (root.val === val) {
            if ( root.left == null && root.right == null) {
                return null
            }
            else if (root.left === null) {
                return root.right 
            } else if (root.right === null) {
                return root.left
            }

            let pred = root.left
            while (pred.right !== null) {
                pred = pred.right
            }
            root.val = pred.val
            root.left = this.delete(root.left, pred.val)
            return root
        }
        root.left = this.delete(root.left, val)
        root.right = this.delete(root.right, val)

        return root
    }

    preorderTraversal(root: BSTNode<number> | null): number[] {
       if (!root) {
            return [];
        }

     const travArr: number[] = [];
     travArr.push(root.val);
     travArr.push(...this.preorderTraversal(root.left));
     travArr.push(...this.preorderTraversal(root.right));

     return travArr;
    }

    inorderTraversal(root: BSTNode<number> | null): number[] {
       if(!root){
            return []
        }

      const left = this.inorderTraversal(root.left)
      const right = this.inorderTraversal(root.right)
      return [...left, root.val, ...right]
   }

   postorderTraversal(root: BSTNode<number> | null) : number[] {
    if(!root) {
        return[]
    }
    const left = this.postorderTraversal(root.left)
    const right = this.postorderTraversal(root.right)
    return[...left, ...right, root.val]
   }
}