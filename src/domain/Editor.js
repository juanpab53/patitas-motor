const clinicalRecord = require("./clinicalRecord");
const Stack = require("../structure/Stack");

class Editor {
    constructor(record = new clinicalRecord()) {
        this.record = record;
        this.undoStack = new Stack();
        this.redoStack = new Stack();
    }

    add(pet, attention) {
        this.record.registerAttention(pet, attention);
        this.undoStack.push({ type: "add", pet, attention });
        this.redoStack = new Stack();
    }

    remove(pet, condition) {
        const history = this.record.records.get(pet);

        if (!history) {
            return null;
        }

        const index = history.indexOf(condition);

        if (index === -1) {
            return null;
        }

        const removed = history.toArray()[index];
        history.delete((item) => item === removed);
        this.undoStack.push({ type: "remove", pet, attention: removed, index });
        this.redoStack = new Stack();

        return removed;
    }

    undo() {
        if (this.undoStack.isEmpty()) {
            return null;
        }

        const action = this.undoStack.pop();
        this.applyInverse(action);
        this.redoStack.push(action);
        return action;
    }

    redo() {
        if (this.redoStack.isEmpty()) {
            return null;
        }

        const action = this.redoStack.pop();
        this.apply(action);
        this.undoStack.push(action);
        return action;
    }

    apply(action) {
        const history = this.record.records.get(action.pet);

        if (action.type === "add") {
            this.record.registerAttention(action.pet, action.attention);
            return;
        }

        history.delete((item) => item === action.attention);
    }

    applyInverse(action) {
        const history = this.record.records.get(action.pet);

        if (action.type === "add") {
            history.delete((item) => item === action.attention);
            return;
        }

        history.insertAt(action.index, action.attention);
    }
}

module.exports = Editor;