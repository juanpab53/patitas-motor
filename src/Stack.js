const Node = require("./Node");

class Stack {
    constructor() {
        this.top = null;
        this.length = 0;
    }

    push(data) {
        const newNode = new Node(data);
        newNode.next = this.top;
        this.top = newNode;
        this.length++;
    }

    pop() {
        if (this.isEmpty()) {
            return null;
        }

        const removed = this.top.data;
        this.top = this.top.next;
        this.length--;
        return removed;
    }

    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.top.data;
    }

    isEmpty() {
        return this.top === null;
    }

    getSize() {
        return this.length;
    }

    toArray() {
        const items = [];
        let current = this.top;

        while (current !== null) {
            items.push(current.data);
            current = current.next;
        }

        return items;
    }
}

module.exports = Stack;