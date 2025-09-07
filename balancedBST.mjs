import { mergeSort } from "./mergeSort.mjs";

class NODE {

  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class TREE {
  root;
  constructor(array) {

    this.root = this.buildTree(array);
  }
  buildTree(array) {
    const sortedArray = this.#sortArray(array);
    const duplicatesremovedArray = this.#removeDuplicates(sortedArray);
    return this.createBalanceBST(duplicatesremovedArray);
  }
  createBalanceBST(array, start = 0, end = array.length - 1) {
    if (start > end) return null;
    const mid = Math.floor((start + end) / 2);
    const node = new NODE(array[mid]);
    node.left = this.createBalanceBST(array, start, mid - 1);
    node.right = this.createBalanceBST(array, mid + 1, end);
    return node;
  }

  insert(value) {
    let pointer = this.root;
    const newNode = new NODE(value);
    recursion(pointer)//initial call;
    function recursion(pointer) {
      if (value === pointer.data) return;//bst not allow duplicate value ;
      if (value < pointer.data) {
        if (pointer.left === null) {
          pointer.left = newNode
          return
        }
        recursion(pointer.left);
      } else {
        if (pointer.right === null) {
          pointer.right = newNode;
          return;
        }
        recursion(pointer.right);
      }
    }

  }

  deleteItem(value) {
    let pointer = this.root;
    let removed = { flag: false };

    this.root = this._deletNode(value, pointer, removed);
    return removed.flag;
  }

  _deletNode(value, pointer, removed) {
    if (pointer == null) return null;
    if (value < pointer.data) {
      pointer.left = this._deletNode(value, pointer.left, removed);
    } else if (value > pointer.data) {
      pointer.right = this._deletNode(value, pointer.right, removed);
    } else {
      removed.flag = true;
      if (pointer.right === null && pointer.left === null) {
        return pointer = null;
      }

      if (pointer.left === null) {
        return pointer.right;
      }
      if (pointer.right === null) {
        return pointer.left;
      }

      //if the pointer have two children find the smallest number in right side ;
      const inorderSuccessor = this.#findInorderSuccessor(pointer);
      pointer.data = inorderSuccessor.data;
      pointer.right = this._deletNode(inorderSuccessor.data, pointer.right, removed);
    }
  }

  #findInorderSuccessor(pointer) {
    pointer = pointer.right;//this make first the pointer to right subtree 
    while (pointer.left) {//this loop finde last leftnode which means smallest value in the subtree.
      pointer = pointer.left;
    }
    return pointer;
  }

  find(value) {
    let currentNode = this.root;
    while (currentNode) {
      if (value < currentNode.data) {
        currentNode = currentNode.left;
      } else if (value > currentNode.data) {
        currentNode = currentNode.right;
      } else {
        return currentNode;
      }
    }
    return null;
  }

  //this is a recursive way of solving the above same proble (finding a node )both are work.
  // findRec(value) {

  //   let currentNode = this.root;
  //   return recursion(currentNode);
  //   function recursion(currentNode) {
  //     if (currentNode === null) return "value not found";
  //     if (value < currentNode.value) {
  //       return recursion(currentNode.left);
  //     } else if (value > currentNode.value) {
  //       return recursion(currentNode.right);
  //     } else {
  //       return currentNode;
  //     }
  //   }
  // }


  levelOrderForEach(cb, currentNode = this.root) {
    if (!cb) throw new console.error('please provide a callback function');

    const que = new QUE;
    que.enque(currentNode);
    while (que.front) {
      const currentNode = que.deque();
      cb(currentNode);
      if (currentNode?.left) que.enque(currentNode.left);
      if (currentNode?.right) que.enque(currentNode.right);
    }

  }

  inorderForEach(cb, currentNode = this.root) {
    if (typeof cb !== "function") throw new Error("pleas provid a valid function");
    if (!currentNode) return;
    this.inorderForEach(cb, currentNode.left);
    cb(currentNode);
    this.inorderForEach(cb, currentNode.right);
  }

  preorderForEach(cb, currentNode = this.root) {
    if (typeof cb !== "function") throw new Error("pleas provid a valid function");
    if (!currentNode) return;
    cb(currentNode);
    this.preorderForEach(cb, currentNode.left);
    this.preorderForEach(cb, currentNode.right);
  }
  postorderForEach(cb, currentNode = this.root) {
    if (typeof cb !== "function") throw new Error("pleas provid a valid function");
    if (currentNode === null) return;
    this.postorderForEach(cb, currentNode.left);
    this.postorderForEach(cb, currentNode.right);
    cb(currentNode);
  }

  height(value) {
    const result = this.find(value);
    if (!result) return null;
    return this.findHeight(result);

  }
  findHeight(root) {
    let heightOfLeftSubtree = 0;
    let heightOfRightSubtree = 0;
    if (root === null) return 0;
    if (root.left === null && root.right === null) return 0;
    if (root.left !== null) {
      heightOfLeftSubtree = this.findHeight(root.left);
    }
    if (root.right !== null) {
      heightOfRightSubtree = this.findHeight(root.right);
    }
    return 1 + Math.max(heightOfLeftSubtree, heightOfRightSubtree);
  }
  depth(value) {
    const depth = findDepth(value, this.root);
    return depth !== depth ? null : depth;//nan is the only value that is not equal to itself in javascript.

    function findDepth(value, currentNode) {
      if (currentNode === null) return NaN;
      if (value === currentNode.data) return 0;
      if (value < currentNode.data) {
        let depth = findDepth(value, currentNode.left);
        return ++depth;
      }
      else {
        let depth = findDepth(value, currentNode.right);
        return ++depth;
      }
    }
  }

  isBalanced(currentNode = this.root) {
    if (currentNode === null) return true;
    if (currentNode.left === null && currentNode.right === null) return true;
    const heightOfLeftSubtree = this.findHeight(currentNode.left);
    const heightOfRightSubtree = this.findHeight(currentNode.right);
    const diffrentBetweenLeftAndRightSubTree = Math.abs(heightOfLeftSubtree - heightOfRightSubtree);
    if (diffrentBetweenLeftAndRightSubTree > 1) return false;
    return this.isBalanced(currentNode.left) && this.isBalanced(currentNode.right)
  }

  #sortArray(array) {
    return mergeSort(array);
  }
  #removeDuplicates(array) {
    const temp = [];
    for (let i = 0; i < array.length; i++) {
      if (array[i] === array[i + 1]) continue;
      temp.push(array[i]);
    }
    return temp;
  }

}




class QUE {

  static NODE = class {
    constructor(value) {
      this.value = value;
      this.next = null;
      this.prev = null;
    }
  }
  front = null;
  back = null;
  enque(value) {
    const newNode = new QUE.NODE(value);
    if (this.front === null) {
      this.front = newNode;
      this.back = newNode;
      return
    }
    newNode.next = this.back;//create a link from newnode to last node in the que.
    this.back.prev = newNode;//create a link from last node in the que to newnode. 
    this.back = newNode;//make newnode the last node of the que.
  }
  deque() {
    if (this.front === null) return "nothing in que";
    const temp = this.front.value;
    if (this.front === this.back) {
      this.front = this.back = null;
      return temp
    }

    this.front = this.front.prev;//make the frontpointer to previous node or null if nothing behind.
    this.front.next = null;//remove the first node in the que.
    return temp;

  }
}

const tree = new TREE([1, 7, 4, 2, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};
prettyPrint(tree.root);
// tree.inorderForEach(node=>console.log(node.data))
console.log(tree.height(23));
console.log(tree.depth(7))
// console.log(tree.isBalanced());

// console.log(Boolean(1))