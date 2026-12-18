const Editor = require("../src/domain/Editor");

const editor = new Editor();
const pet = "Luna";

const attentionA = { date: "01/03", reason: "Vacunación", veterinarian: "Dra. Ríos", cost: 85000 };
const attentionB = { date: "15/03", reason: "Control", veterinarian: "Dr. Gómez", cost: 40000 };
const attentionC = { date: "20/03", reason: "Desparasitación", veterinarian: "Dra. Ríos", cost: 30000 };

function actionLabel(action) {
    return `${action.type} ${action.attention.reason}`;
}

function printState(step) {
    const history = editor.record.records.get(pet);
    const items = history ? history.toArray().map((item) => item.reason) : [];
    const undo = editor.undoStack.toArray().map(actionLabel);
    const redo = editor.redoStack.toArray().map(actionLabel);

    console.log(`\n=== ${step} ===`);
    console.log(`History: [${items.join(", ")}]`);
    console.log(`Undo stack (top -> bottom): [${undo.join(" | ")}]`);
    console.log(`Redo stack (top -> bottom): [${redo.join(" | ")}]`);
}

editor.add(pet, attentionA);
printState("1. add A");

editor.add(pet, attentionB);
printState("2. add B");

editor.remove(pet, (attention) => attention === attentionA);
printState("3. remove A");

editor.undo();
printState("4. undo");

editor.undo();
printState("5. undo");

editor.redo();
printState("6. redo");

editor.add(pet, attentionC);
printState("7. add C");

const redoResult = editor.redo();
console.log(`\nredo() result at step 8: ${redoResult}`);
printState("8. redo");

console.log("\n=== Empty stack edge cases ===");
const emptyEditor = new Editor();
console.log(`undo() on empty: ${emptyEditor.undo()}`);
console.log(`redo() on empty: ${emptyEditor.redo()}`);