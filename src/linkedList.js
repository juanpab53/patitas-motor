const Node = require("../src/Node.js");

class linkedList {
    constructor() {
        this.head = null,
            this.queue = null,
            this.size = 0
    }

    addEnd(data) {
        const newnode = new Node(data)
        if (this.isEmpty()) {
            this.head = newnode
            this.queue = newnode
        } else {
            this.queue.next = newnode;
            this.queue = newnode;
            newnode.next = null;
        }
        this.size++;
    }

    addBegining(data) {
        const newnode = new Node(data)
        if (this.isEmpty()) {
            this.head = newnode
            this.queue = newnode
        } else {
            newnode.next = this.head;
            this.head = newnode;
        }
        this.size++
    }

    search(condition) {
        const found = this.findNode(condition)
        return found === null ? null : found.data
    }

    insertAfter(condition, data) {
        const existingNode = this.findNode(condition);
        if (existingNode === null) {
            throw new Error("Node not found");
        }

        const newNode = new Node(data);
        newNode.next = existingNode.next;
        existingNode.next = newNode;

        if (existingNode === this.queue) {
            this.queue = newNode;
        }

        this.size++;
    }

    delete(condition) {
        let current = this.head;
        let previous = null;

        while (current !== null && !this.matches(current.data, condition)) {
            previous = current;
            current = current.next;
        }

        if (current === null) {
            return null
        }

        const removed = current.data

        if (previous === null) {
            this.head = current.next;
        } else {
            previous.next = current.next;
        }

        if (current === this.queue) {
            this.queue = previous;
        }

        current.next = null;
        this.size--;

        return removed
    }

    iterate(callback) {
        let actual = this.head;
        let index = 0;
        while (actual !== null) {
            callback(actual.data, index);
            actual = actual.next;
            index++;
        }
    }

    indexOf(condition) {
        let current = this.head;
        let index = 0;

        while (current !== null) {
            if (this.matches(current.data, condition)) {
                return index;
            }

            current = current.next;
            index++;
        }

        return -1;
    }

    insertAt(index, data) {
        if (index < 0 || index > this.size) {
            throw new Error("Index out of range");
        }

        if (index === 0) {
            this.addBegining(data);
            return;
        }

        if (index === this.size) {
            this.addEnd(data);
            return;
        }

        let previous = this.head;
        let currentIndex = 0;

        while (currentIndex < index - 1) {
            previous = previous.next;
            currentIndex++;
        }

        const newNode = new Node(data);
        newNode.next = previous.next;
        previous.next = newNode;
        this.size++;
    }

    matches(data, condition) {
        return typeof condition === "function" ? condition(data) : data === condition
    }

    findNode(condition) {
        let current = this.head
        while (current !== null) {
            if (this.matches(current.data, condition)) {
                return current
            }
            current = current.next
        }
        return null
    }

    toArray() {
        const result = [];
        this.iterate((data) => result.push(data));
        return result;
    }

    isEmpty() {
        return this.head === null;
    }

    getSize() {
        return this.size;
    }
}

module.exports = linkedList