const Node = require('./Node');

class Queue {
    constructor() {
        this.front = null;
        this.rear = null;
        this.length = 0;
    }

    enqueue(data) {
        const newNode = new Node(data);

        if (this.isEmpty()) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }

        this.length++;
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }

        const removed = this.front.data;
        this.front = this.front.next;

        if (this.front === null) {
            this.rear = null;
        }

        this.length--;
        return removed;
    }

    peek() {
        if (this.isEmpty()) {
            return null;
        }

        return this.front.data;
    }

    isEmpty() {
        return this.front === null;
    }

    getSize() {
        return this.length;
    }

}

module.exports = Queue;