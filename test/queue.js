const Queue = require("../src/structure/Queue");

const turns = [
    { pet: "Lola", owner: "Carlos", arrivalTime: "08:30", reason: "Vacunación" },
    { pet: "Toby", owner: "María", arrivalTime: "08:45", reason: "Cojera" },
    { pet: "Mía", owner: "Ana", arrivalTime: "09:00", reason: "Control posquirúrgico" },
    { pet: "Bruno", owner: "Luis", arrivalTime: "09:15", reason: "Consulta general" },
    { pet: "Nala", owner: "Sofía", arrivalTime: "09:30", reason: "Desparasitación" },
];

const queue = new Queue();

console.log("=== Enqueue 5 turns ===");
for (const turn of turns) {
    queue.enqueue(turn);
    console.log(`Enqueued: ${turn.pet} | front: ${queue.peek().pet} | rear: ${turn.pet} | size: ${queue.getSize()}`);
}

console.log("\n=== Dequeue in FIFO order ===");
while (!queue.isEmpty()) {
    const turn = queue.dequeue();
    console.log(`Dequeued: ${turn.pet} | next front: ${queue.peek() === null ? "null" : queue.peek().pet} | size: ${queue.getSize()}`);
}

console.log("\n=== Empty queue edge case ===");
const emptyResult = queue.dequeue();
console.log(`dequeue() on empty: ${emptyResult}`);
console.log(`front: ${queue.front}`);
console.log(`rear: ${queue.rear}`);
console.log(`isEmpty: ${queue.isEmpty()}`);
console.log(`size: ${queue.getSize()}`);

function benchmarkQueue(total) {
    const q = new Queue();

    console.time(`Queue enqueue ${total}`);
    for (let i = 0; i < total; i++) {
        q.enqueue({ pet: "Pet", owner: "Owner", arrivalTime: "00:00", reason: "Turn", number: i });
    }
    console.timeEnd(`Queue enqueue ${total}`);

    console.time(`Queue dequeue ${total}`);
    for (let i = 0; i < total; i++) {
        q.dequeue();
    }
    console.timeEnd(`Queue dequeue ${total}`);
}

function benchmarkArray(total) {
    const arr = [];

    console.time(`Array enqueue ${total}`);
    for (let i = 0; i < total; i++) {
        arr.push({ pet: "Pet", owner: "Owner", arrivalTime: "00:00", reason: "Turn", number: i });
    }
    console.timeEnd(`Array enqueue ${total}`);

    console.time(`Array dequeue ${total}`);
    for (let i = 0; i < total; i++) {
        arr.shift();
    }
    console.timeEnd(`Array dequeue ${total}`);
}

const total = 100000;
console.log(`\n=== Benchmark ${total} turns ===`);
benchmarkQueue(total);
benchmarkArray(total);