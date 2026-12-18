const Node = require("../src/structure/Node");
const linkedList = require("../src/structure/linkedList");
const Queue = require("../src/structure/Queue");
const Stack = require("../src/structure/Stack");
const clinicalRecord = require("../src/domain/clinicalRecord");
const Reception = require("../src/domain/Reception");
const Editor = require("../src/domain/Editor");
const {
    catalog,
    countServices,
    depth,
    findService,
    servicePath,
    packagePrice,
    servicesInRange,
} = require("../src/domain/catalog");

let passed = 0;
let failed = 0;

function check(label, condition) {
    if (condition) {
        console.log(`OK - ${label}`);
        passed++;
    } else {
        console.log(`FALLA - ${label}`);
        failed++;
    }
}

const node = new Node("A");
check("Node normal: stores data and null next", node.data === "A" && node.next === null);
node.next = new Node("B");
check("Node edge: next can link another node", node.next.data === "B");

const list = new linkedList();
list.addEnd({ reason: "Vacunación", cost: 85000 });
list.addEnd({ reason: "Control", cost: 40000 });
check(
    "linkedList normal: addEnd and search",
    list.getSize() === 2 && list.search((item) => item.reason === "Control").cost === 40000
);
check("linkedList edge: delete missing returns null", list.delete(() => false) === null && list.getSize() === 2);
check(
    "linkedList recursive: matches iterative size, cost and search",
    (() => {
        let cost = 0;
        list.iterate((item) => {
            cost += item.cost;
        });
        return list.recursiveSize() === list.getSize()
            && list.recursiveTotalCost() === cost
            && list.recursiveSearch((item) => item.reason === "Control") === list.search((item) => item.reason === "Control");
    })()
);

const queue = new Queue();
queue.enqueue("Lola");
queue.enqueue("Toby");
check("Queue normal: FIFO", queue.dequeue() === "Lola" && queue.peek() === "Toby");
queue.dequeue();
check("Queue edge: dequeue empty returns null", queue.dequeue() === null && queue.isEmpty() && queue.getSize() === 0);

const stack = new Stack();
stack.push("A");
stack.push("B");
check("Stack normal: LIFO", stack.pop() === "B" && stack.peek() === "A");
stack.pop();
check("Stack edge: pop empty returns null", stack.pop() === null && stack.isEmpty());

const record = new clinicalRecord();
const attention = { date: "02/02", reason: "Vacunación", veterinarian: "Dra. Ríos", cost: 85000 };
record.registerAttention("Lola", attention);
check(
    "clinicalRecord normal: registers by pet",
    record.records.get("Lola").getSize() === 1
        && record.records.get("Lola").search((item) => item === attention) === attention
);
check("clinicalRecord edge: unknown pet has no history", record.records.has("Mía") === false);

const reception = new Reception();
reception.registerArrival({ pet: "Toby", type: "general" });
reception.registerArrival({ pet: "Luna", type: "urgency" });
check(
    "Reception normal: urgency before general",
    reception.callNext().pet === "Luna" && reception.callNext().pet === "Toby"
);
check("Reception edge: empty callNext returns null", reception.callNext() === null && !reception.hasWaitingTurns());

const editor = new Editor();
const action = { date: "01/03", reason: "Vacunación", cost: 85000 };
editor.add("Luna", action);
check(
    "Editor normal: add then undo and redo",
    editor.undo() !== null
        && editor.record.records.get("Luna").getSize() === 0
        && editor.redo() !== null
        && editor.record.records.get("Luna").getSize() === 1
);
const emptyEditor = new Editor();
check("Editor edge: undo/redo on empty return null", emptyEditor.undo() === null && emptyEditor.redo() === null);

check(
    "catalog normal: hierarchy, findService, path and package",
    countServices(catalog) === 9
        && depth(catalog) === 3
        && findService(catalog, "Gata").price === 280000
        && JSON.stringify(servicePath(catalog, "Gata")) === JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"])
        && packagePrice(catalog.subcategories[1]) === 702000
);
check(
    "catalog edge: missing service and empty range",
    findService(catalog, "Peluquería") === null
        && servicePath(catalog, "Peluquería") === null
        && servicesInRange(catalog, 500000, 600000).length === 0
);

console.log(`\n${passed} OK, ${failed} FALLA`);

if (failed > 0) {
    process.exitCode = 1;
}
