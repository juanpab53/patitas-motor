const Queue = require("../structure/Queue");

class Reception {
    constructor() {
        this.emergencyQueue = new Queue();
        this.generalQueue = new Queue();
    }

    registerArrival(turn) {
        if (turn.type === "urgency") {
            this.emergencyQueue.enqueue(turn);
            return;
        }

        this.generalQueue.enqueue(turn);
    }

    callNext() {
        if (!this.emergencyQueue.isEmpty()) {
            return this.emergencyQueue.dequeue();
        }

        if (!this.generalQueue.isEmpty()) {
            return this.generalQueue.dequeue();
        }

        return null;
    }

    hasWaitingTurns() {
        return !this.emergencyQueue.isEmpty() || !this.generalQueue.isEmpty();
    }
}

module.exports = Reception;