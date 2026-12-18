const linkedList = require("../src/structure/linkedList");
const Node = require("../src/structure/Node");
const { attention1, attention2, attention3, attention4, missingAttention } = require("./nodes");

function buildList(values) {
    const list = new linkedList();
    let previous = null;

    for (const value of values) {
        const node = new Node(value);
        if (previous === null) {
            list.head = node;
        } else {
            previous.next = node;
        }
        previous = node;
    }

    list.queue = previous;
    list.size = values.length;
    return list;
}

function attentionData(value) {
    return value instanceof Node ? value.data : value;
}

function formatAttention(value, indent = "  ") {
    const data = attentionData(value);

    if (data === null) {
        return `${indent}(vacío)`;
    }

    return [
        `${indent}Date: ${data.date}`,
        `${indent}Reason: ${data.reason}`,
        `${indent}Veterinarian: ${data.veterinarian}`,
        `${indent}Cost: ${data.cost}`,
    ].join("\n");
}

function formatSummary(value) {
    const data = attentionData(value);
    return `${data.date} · ${data.reason} · ${data.veterinarian} · ${data.cost}`;
}

function formatList(list) {
    const nodes = list
        .toArray()
        .map((value, index) => `    [${index}]\n${formatAttention(value, "      ")}`)
        .join("\n");

    return [
        `  Size: ${list.getSize()}`,
        "  Head:",
        formatAttention(list.head === null ? null : list.head.data, "    "),
        "  Tail:",
        formatAttention(list.queue === null ? null : list.queue.data, "    "),
        `  Tail.next: ${list.queue === null || list.queue.next === null ? "null" : formatSummary(list.queue.next.data)}`,
        "  Nodes:",
        nodes,
    ].join("\n").trimEnd();
}

function showState(label, list) {
    console.log(`${label}\n${formatList(list)}`);
}

function runCase(title, initialValues, operation, args) {
    const list = buildList(initialValues);
    const description = `${operation}(${args.map(formatSummary).join(", ")})`;

    console.log(`\n=== ${title} ===`);
    showState("Initial state:", list);

    const result = list[operation](...args);

    if (operation === "delete") {
        console.log(`\nResult: ${result === null ? "null" : formatSummary(result)}`);
    }

    console.log();
    showState(`After ${description}:`, list);
}


// Test for the linked list implementation
/*
    Add cases
*/
runCase("1. Empty list - addBegining", [], "addBegining", [attention1]);
runCase("2. Empty list - addEnd", [], "addEnd", [attention1]);
runCase("3. List with one node - addBegining", [attention1], "addBegining", [attention2]);
runCase("4. List with one node - addEnd", [attention1], "addEnd", [attention2]);
runCase("5. List with multiple nodes - addBegining", [attention1, attention2, attention3], "addBegining", [attention4]);
runCase("6. List with multiple nodes - addEnd", [attention1, attention2, attention3], "addEnd", [attention4]);
//Insert after
runCase("7. Insert after a specific node", [attention1, attention2, attention3], "insertAfter", [attention2, attention4]);
runCase("8. Insert after the tail", [attention1, attention2, attention3], "insertAfter", [attention3, attention4]);

/*
    Delete cases
*/
runCase("9. Delete from an empty list", [], "delete", [attention1]);
runCase("10. Delete the only node", [attention1], "delete", [attention1]);
runCase("11. Delete the head", [attention1, attention2, attention3], "delete", [attention1]);
runCase("12. Delete the tail", [attention1, attention2, attention3], "delete", [attention3]);
runCase("13. Delete a node that doesn't exist", [attention1, attention2, attention3], "delete", [missingAttention]);

const petHistories = {
    Lola: [
        { date: "02/02", reason: "Vacunación", veterinarian: "Dra. Ríos", cost: 85000 },
        { date: "15/03", reason: "Control de peso", veterinarian: "Dr. Gómez", cost: 40000 },
        { date: "20/05", reason: "Limpieza dental", veterinarian: "Dra. Ríos", cost: 150000 },
    ],
    Toby: [
        { date: "10/01", reason: "Consulta por cojera", veterinarian: "Dr. Gómez", cost: 60000 },
        { date: "12/01", reason: "Radiografía de pata", veterinarian: "Dr. Gómez", cost: 120000 },
        { date: "05/04", reason: "Vacunación", veterinarian: "Dra. Ríos", cost: 85000 },
    ],
    Mía: [
        { date: "18/02", reason: "Esterilización", veterinarian: "Dra. Ríos", cost: 280000 },
        { date: "25/02", reason: "Control posquirúrgico", veterinarian: "Dra. Ríos", cost: 0 },
    ],
};

function countIterative(list) {
    let current = list.head;
    let total = 0;

    while (current !== null) {
        total++;
        current = current.next;
    }

    return total;
}

function compareRecursiveMethods(pet, values) {
    const list = buildList(values);
    const hasVaccination = (attention) => attentionData(attention).reason.includes("Vacunación");

    let iterativeCost = 0;
    list.iterate((attention) => {
        iterativeCost += attentionData(attention).cost;
    });

    const iterativeReverse = list.toArray().reverse().map(formatSummary);
    const recursiveReverse = [];
    list.printReverse((attention) => recursiveReverse.push(formatSummary(attention)));

    const iterativeFound = list.search(hasVaccination);
    const recursiveFound = list.recursiveSearch(hasVaccination);

    console.log(`\n=== ${pet}: recursive vs iterative ===`);
    console.log(`Size: ${list.getSize()} / ${list.recursiveSize()}`);
    console.log(`Total cost: ${iterativeCost} / ${list.recursiveTotalCost()}`);
    console.log(`Vaccination match equal: ${iterativeFound === recursiveFound}`);
    console.log(`Reverse order equal: ${JSON.stringify(iterativeReverse) === JSON.stringify(recursiveReverse)}`);
    for (const line of recursiveReverse) {
        console.log(`  ${line}`);
    }
}

for (const [pet, values] of Object.entries(petHistories)) {
    compareRecursiveMethods(pet, values);
}

console.log("\n=== 100,000 nodes call stack test ===");
const largeList = new linkedList();

for (let index = 0; index < 100000; index++) {
    largeList.addEnd({
        date: `D${index}`,
        reason: `Generated attention ${index}`,
        veterinarian: "Dr. Test",
        cost: 1,
    });
}

console.log(`Cached size: ${largeList.getSize()}`);
console.log(`Iterative traversal size: ${countIterative(largeList)}`);

try {
    console.log(`Recursive size: ${largeList.recursiveSize()}`);
} catch (error) {
    console.log(`Recursive size error: ${error.name}: ${error.message}`);
}