# Patitas-motor

A JavaScript project for a veterinary clinic that models each pet's clinical history as a singly linked list.  
Attention records (`date`, `reason`, `veterinarian`, `cost`) are registered per pet name, and a report prints the history, number of attentions, total cost and last vaccination for every pet.

## Requirements

- Node.js: No dependencies and no `package.json` are needed.

## How to run

```bash
node src/report.js       # per-pet clinical report
node src/simulation.js   # full morning simulation (priority, histories, undo correction)
node test/list.js        # linked list operation cases
node test/nodes.js       # manual node chain and total cost
node test/queue.js       # FIFO queue cases and 100000-turn benchmark
node test/editor.js      # undo/redo sequence trace
```

`node test/list.js` also prints the `tets/nodes.js` output because it imports that module.

## Data structures

- **Node** (`src/Node.js`) — `{ data, next }`, the building block of the list.
- **linkedList** (`src/linkedList.js`) — singly linked list with `head`, `queue` (tail) and `size`. It supports `addEnd`, `addBegining`, `search`, `insertAfter`, `delete`, `iterate`, `toArray`, `isEmpty` and `getSize`.  
`search(condition)` returns the first matching data or `null`; `insertAfter(condition, data)` links after the first match; `delete(condition)` returns the removed data or `null` without breaking the list.
- **clinicalRecord** (`src/clinicalRecord.js`) — a `Map` keyed by pet name whose values are `linkedList` instances; `registerAttention(pet, attention)` creates the history if it does not exist and appends the attention with `addEnd`.
- **Attention** — plain object `{ date, reason, veterinarian, cost }`.
- **Array** — `petsData` in `src/report.js` holds the seed records grouped by pet name.
- **Reception** (`src/Reception.js`) — manages two `Queue` instances (`emergencyQueue`, `generalQueue`); `registerArrival(turn)` enqueues by type and `callNext()` prioritizes urgencies while preserving FIFO inside each type.
- **Queue** (`src/Queue.js`) — FIFO queue (`front`, `rear`, `length`) reusing `Node`; `enqueue`/`dequeue`/`peek`/`isEmpty`/`getSize`.
- **Stack** (`src/Stack.js`) — LIFO stack (`top`, `length`) reusing `Node`; `push`/`pop`/`peek`/`isEmpty`/`getSize`.
- **Editor** (`src/Editor.js`) — wraps `clinicalRecord` with `add`, `remove`, `undo`, `redo` using two stacks.
- **Simulation** (`src/simulation.js`) — runs the Saturday morning scenario, registers completed attentions through Editor, simulates/corrects a receptionist error with undo, prints report and updated histories, and validates empty-room calls.

## Project structure

```text
patitas-motor/
├── bitacora.md
├── README.md
├── src/
│   ├── Node.js
│   ├── linkedList.js
│   ├── clinicalRecord.js
│   ├── Queue.js
│   ├── Reception.js
│   ├── Stack.js
│   ├── Editor.js
│   ├── simulation.js
│   └── report.js
└── test/
    ├── nodes.js
    ├── list.js
    ├── queue.js
    └── editor.js
```
