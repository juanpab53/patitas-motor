const linkedList = require("../src/linkedList");
const Node = require("../src/Node");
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
