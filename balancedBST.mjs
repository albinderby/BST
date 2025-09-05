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
      if(value===pointer.data)return ;//bst not allow duplicate value ;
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


