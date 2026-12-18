# Patitas v1.0

A dependency-free Node.js engine for a veterinary clinic. It models clinical histories, reception turns, undo/redo corrections, and a recursive service catalog. A single command prints a guided demonstration of the whole engine.

## Requirements

- Node.js 17+ (`catalog.js` uses `structuredClone`). Node.js 18 LTS or newer is recommended.
- No dependencies and no `package.json` are needed.

## Run the demonstration

```bash
node demo.js
```

The demonstration prints five sections:

1. Service catalog hierarchy
2. Morning simulation with urgencies
3. Correction with undo and redo
4. Final clinical histories
5. Service lookup, path and package price

## Run the tests

```bash
node test/todo.js
```

Every check prints `OK`. Any failure prints `FALLA` and exits with code `1`.

Detailed traces are still available:

```bash
node test/nodes.js
node test/list.js
node test/queue.js
node test/editor.js
node test/catalog.js
node src/domain/report.js
node src/domain/catalog.js
```

## Structures and their use in Patitas

- **Attention** — plain object `{ date, reason, veterinarian, cost }`. It is the data stored in each history entry.
- **Array** — used for seed records, simulation reports and benchmark comparisons. It is not used as the clinical history because `shift` is O(n).
- **Node** (`src/structure/Node.js`) — `{ data, next }`, the building block of the linked structures.
- **linkedList** (`src/structure/linkedList.js`) — one clinical history per pet, with `head`, tail `queue` and cached `size`. It supports iterative and recursive operations.
- **Queue** (`src/structure/Queue.js`) — FIFO reception turns. It uses `front`, `rear` and `length`.
- **Stack** (`src/structure/Stack.js`) — LIFO action history. It uses `top`, `length` and linked `Node` instances.
- **Map** — internal storage of `clinicalRecord`, keyed by pet name.
- **clinicalRecord** (`src/domain/clinicalRecord.js`) — indexes one `linkedList` per pet and appends attentions with `addEnd`.
- **Reception** (`src/domain/Reception.js`) — manages two `Queue` instances: urgencies are attended first, while FIFO order is preserved inside each type.
- **Editor** (`src/domain/Editor.js`) — wraps `clinicalRecord` with `add`, `remove`, `undo` and `redo` using two stacks.
- **catalog** (`src/domain/catalog.js`) — nested service tree with recursive counting, listing, depth, search, path, package pricing and range filtering.
- **simulation** (`src/domain/simulation.js`) — orchestrates the Saturday morning scenario for `demo.js`.
- **report** (`src/domain/report.js`) — prints the seed per-pet clinical report.

## Project structure

```text
patitas-motor/
├── bitacora.md
├── demo.js
├── README.md
├── src/
│   ├── structure/
│   │   ├── Node.js
│   │   ├── linkedList.js
│   │   ├── Queue.js
│   │   └── Stack.js
│   └── domain/
│       ├── clinicalRecord.js
│       ├── Reception.js
│       ├── Editor.js
│       ├── catalog.js
│       ├── simulation.js
│       └── report.js
└── test/
    ├── todo.js
    ├── nodes.js
    ├── list.js
    ├── queue.js
    ├── editor.js
    └── catalog.js
```

## Complexity

`n` is the number of nodes, turns, actions or services; `d` is catalog depth; `k` is the number of returned services.

| Structure | Operations | Time | Extra memory |
| --- | --- | --- | --- |
| `Node` | construct, read and write `data` / `next` | O(1) | O(1) per node |
| `linkedList` | `addEnd`, `addBegining`, `isEmpty`, `getSize` | O(1) | O(1) |
| `linkedList` | `search`, `findNode`, `insertAfter`, `delete`, `indexOf`, `insertAt`, `iterate` | O(n) | O(1) |
| `linkedList` | `toArray` | O(n) | O(n) output |
| `linkedList` | `recursiveSize`, `recursiveTotalCost`, `recursiveSearch`, `printReverse` | O(n) | O(n) call stack |
| `Queue` | `enqueue`, `dequeue`, `peek`, `isEmpty`, `getSize` | O(1) | O(1) |
| `Stack` | `push`, `pop`, `peek`, `isEmpty`, `getSize` | O(1) | O(1) |
| `Stack` | `toArray` | O(n) | O(n) output |
| `Map` | `get`, `set`, `has` | O(1) average | O(n) histories |
| `clinicalRecord` | `registerAttention` | O(1) average | O(1) per new pet |
| `Reception` | `registerArrival`, `callNext`, `hasWaitingTurns` | O(1) | O(1) |
| `Editor` | `add` | O(1) | O(n) action stacks |
| `Editor` | `remove`, `undo`, `redo` | O(n) worst case because list relinking is used | O(n) action stacks |
| `catalog` | `countServices`, `listCatalog`, `depth`, `findService`, `servicePath`, `sumServices`, `packagePrice`, `servicesInRange` | O(n) over services and subcategories | O(d) call stack, O(k) range output |
| `Array` | index access | O(1) | O(n) |
| `Array` | `push` | amortized O(1) | O(n) |
| `Array` | `shift` | O(n) | O(1) |

The official engine keeps the iterative linked-list operations because recursion grows the call stack by O(n) and can throw `RangeError: Maximum call stack size exceeded` on long histories.
