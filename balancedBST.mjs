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
      pointer.left = this._deletNode(value, pointer.left);
    } else if (value > pointer.data) {
      pointer.right = this._deletNode(value, pointer.data);
    } else {
      removed.flag = true;
      if (pointer.right === null && pointer.left === null) {
        return pointer = null;
      }

      if (pointer.left === null) {
        return pointer = pointer.right;
      }
      if (pointer.right === null) {
        return pointer = pointer.left;
      }

      //if the pointer have two children find the smallest number in right side ;
      const inorderSuccessor = this.#findInorderSuccessor(pointer);
      pointer.data = inorderSuccessor.data;
      this._deletNode(inorderSuccessor.data, inorderSuccessor);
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
  findRec(value) {

    let currentNode = this.root;
    return recursion(currentNode);
    function recursion(currentNode) {
      if(currentNode===null)return "value not found";
      if (value < currentNode.value) {
        return recursion(currentNode.left);
      } else if (value > currentNode.value) {
        return recursion(currentNode.right);
      } else {
        return currentNode;
      }
    }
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


