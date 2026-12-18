# Bitacora

Space where technical decisions and deliverables are explained regarding.

## Miniretos 1-4

    Here are the works for the first day.

---

### Minireto 1

Node map:

    attention1 -> attention2 -> attention3 -> null

    attention1 -> null ; attention2 -> attention3 -> null

Access to the nodes `attention2` and `attention3` is lost, since the only existing reference was the `head` reference in `attention1` and that node have not more access to the rest.

---

Initial states of the nodes:

| Node | Data | Next |
| ---- | ---- | ---- |
| 1 | date: 02/02, reason: Vacunación, veterinarian: Dra.Ríos, cost: 85000 | Node 2 |
| 2 | date: 15/03, reason: Control de peso, veterinarian: Dr. Gómez, cost: 40000 | Node 3 |
| 3 | date: 20/05, reason: Limpieza dental, veterinarian: Dra.Ríos, cost: 150000 | null |

---

### Minireto 2

#### Empty List

In this case it doesn't matter the method, beacuse the list is empty, any node that is created at here is the head `Add at the beginning` and are equals in this case `Add at the end`

    Head
    ↓
    [New Node] -> NULL

#### List with a node

In this case the `Add at the beginning` create a node, connect the new node with the `Head` and move the `Head` to the new node. The old node points out to null.

`Add at the end` connect the actual node with the new one, an this new points out to null.

Initial state
    `Head -> NULL`

Add in any case

    Head
    ↓
    [New Node] → NULL

#### List with multiple nodes

`Add at the beginning` create a node, connect the new node with the `Head` move the `Head` to the new one.

`Add at the end` if there's a pointer called `Queue` the node that have this pointer point out at the new one and `Queue` moves to the new node.

Initial State

        Head                              Queue
        ↓                                  ↓
        [Node 1] → [Node 2] → [Node 3] → NULL

Add at the beginning

        Head                               Queue
        ↓                                   ↓
        [New Node] → [Node 1] → [Node 2] → [Node 3] → NULL

Add at the end

    Head                                      Queue
        ↓                                          ↓
        [Node 1] → [Node 2] → [Node 3] → [New Node] → NULL

---

### Minireto 3

#### Delete the head

    Head        Queue
     ↓            ↓
    [A] → [B] → [C] → null

    previous = null, current = [A]

    Head  Queue
     ↓     ↓
    [B] → [C] → null

`head = [B]`, `[A].next = null`, `size--` and `queue` remains `[C]`.

#### Delete a middle node

    Head       Queue
     ↓           ↓
    [A] → [B] → [C] → null

    previous = [A], current = [B]

    Head  Queue
     ↓      ↓
    [A] → [C] → null

`[A].next = [C]`, `[B].next = null` and `size--`.

#### Delete the tail

    Head        Queue
     ↓           ↓
    [A] → [B] → [C] → null

    previous = [B], current = [C]

    Head   Queue
     ↓      ↓
    [A] → [B] → null

`[B].next = null`, `queue = [B]`, `[C].next = null` and `size--`.

#### Empty, single node and missing data

- Empty list: `head` and `queue` are `null`; `delete` returns `null` and `size` stays `0`.
- Single node: `head = null`, `queue = null`, `size = 0` and the removed data is returned.
- Missing data: traversal ends with `current === null`; no reference or `size` changes and `delete` returns `null`.

#### Complexity

| Method | Complexity | Why |
| --- | --- | --- |
| `search(condition)` | O(n) | Uses `_findNode` and stops at the first matching data. |
| `_findNode(condition)` | O(n) | Walks from `head` until the first match or `null`. |
| `_matches(data, condition)` | O(1) | Calls the predicate or compares by reference. |
| `insertAfter(condition, data)` | O(n) | Finding the node is linear; relinking and moving `queue` are O(1). |
| `delete(condition)` | O(n) | It must find the node and its previous node; relinking is O(1). |
| `addEnd(data)` | O(1) | `queue` gives direct access to the last node. |
| `addBegining(data)` | O(1) | Only `head` is relinked. |
| `iterate(callback)` | O(n) | Visits every data once. |
| `toArray()` | O(n) | Builds one array entry per node. |
| `isEmpty()` | O(1) | Reads `head`. |
| `getSize()` | O(1) | Reads `size`. |

Deleting the tail in a singly linked list requires traversing it because `queue` has no reference to the node before it. The only way to set `queue = previous` is to walk from `head` until `current.next === queue`.

---

### Minireto 4

#### Linked list vs array

| Operation | Singly linked list (with tail pointer) | Array |
| --- | --- | --- |
| Add at the end | O(1) — `addEnd` links the new node after `queue` and updates `queue`. | Amortized O(1) — `push` appends at the end; it can be O(n) when the array resizes. |
| Add at the beginning | O(1) — `addBegining` relinks `head` without moving other nodes. | O(n) — `unshift` shifts every existing element one position to the right. |
| Access attention number k | O(n) — it must traverse from `head` node by node until k. | O(1) — direct index access `array[k]`. |
| Search | O(n) — `search` walks the list until the first match or `null`. | O(n) — linear scan (`find`/`indexOf`) checks elements until a match. |
| Delete the first element | O(1) — move `head` to `head.next` and update `queue/size`. | O(n) — `shift` removes index 0 and shifts every remaining element left. |

---

## Miniretos 5-8

### Minireto 5

#### Queue state (FIFO)

After enqueue Lola, Toby, Mía:

    front                rear
      ↓                    ↓
    [Lola] -> [Toby] -> [Mía] -> null

After one dequeue() (Lola leaves, returns Lola):

    front      rear
      ↓          ↓
    [Toby] -> [Mía] -> null

After dequeuing until empty:

    front = null
    rear = null
    size = 0

#### Complexity for Queue in Minireto 5

| Operation | Queue (linked nodes) | Array (`push` / `shift`) |
| --- | --- | --- |
| `enqueue` / `push` | O(1) — links after `rear` and updates `rear`; no loop. | O(1) amortized — appends at the end. |
| `dequeue` / `shift` | O(1) — moves `front` to `front.next`; no loop. | O(n) — `shift()` removes index 0 and reindexes every remaining element. |
| `peek` / `[0]` | O(1) — reads `front.data`. | O(1) — direct index access. |
| `isEmpty` | O(1) — checks `front === null`. | O(1) — checks `length === 0`. |
| `getSize` / `length` | O(1) — reads stored counter. | O(1) — reads `length`. |

#### Benchmark (100,000 turns)

| Implementation | Enqueue | Dequeue |
| --- | --- | --- |
| Queue (linked nodes) | 34.652ms | 2.003ms |
| Array (`push`/`shift`) | 18.188ms | 1.639ms |

---

### Minireto 6

#### Manual trace (one office, 20 min per attention)

| Arrival | Pet | Type | Attention starts | Wait (min) |
| ---: | --- | --- | ---: | ---: |
| 08:00 | Toby | General | 08:00 | 0 |
| 08:05 | Max | General | 09:20 | 75 |
| 08:10 | Luna | Urgency | 08:20 | 10 |
| 08:20 | Simón | General | 09:40 | 80 |
| 08:25 | Kira | Urgency | 08:40 | 15 |
| 08:40 | Nala | General | 10:00 | 80 |
| 09:00 | Rocky | Urgency | 09:00 | 0 |

Expected order: Toby, Luna, Kira, Rocky, Max, Simón, Nala.  
Expected averages: urgency = (10 + 15 + 0) / 3 = 8.33 min; general = (0 + 75 + 80 + 80) / 4 = 58.75 min.

#### Program result comparison

Program order and waits must match the manual table above.

- Urgency average: 8.33 min
- General average: 58.75 min

### Minireto 7

#### Stack decision

`Stack` is implemented with linked nodes (`Node`) and a `top` reference. It reuses the project structure and keeps `push`, `pop`, `peek`, `isEmpty`, and `getSize` as O(1) operations by touching only the top node.

#### Undo/redo trace (8 steps)

| Step | History | Undo stack (top -> bottom) | Redo stack (top -> bottom) |
| --- | --- | --- | --- |
| 1. add A | [Vacunación] | [add Vacunación] | [] |
| 2. add B | [Vacunación, Control] | [add Control \| add Vacunación] | [] |
| 3. remove A | [Control] | [remove Vacunación \| add Control \| add Vacunación] | [] |
| 4. undo | [Vacunación, Control] | [add Control \| add Vacunación] | [remove Vacunación] |
| 5. undo | [Vacunación] | [add Vacunación] | [add Control \| remove Vacunación] |
| 6. redo | [Vacunación, Control] | [add Control \| add Vacunación] | [remove Vacunación] |
| 7. add C | [Vacunación, Control, Desparasitación] | [add Desparasitación \| add Control \| add Vacunación] | [] |
| 8. redo | [Vacunación, Control, Desparasitación] | [add Desparasitación \| add Control \| add Vacunación] | [] |

Step 8 returns `null` and does not change the history because `add C` cleared the redo stack. `undo()` and `redo()` on empty stacks return `null` without errors.

---

### Minireto 8

#### Full simulation integration

- Each completed attention is registered in the pet history through `Editor`.
- Receptionist error: Nala's attention was registered under Lola by mistake, detected, corrected with `undo()`, then registered under Nala.
- Safety validation: calling `callNext()` when the office/reception is empty returns `null` and prints a safe message (no failure).

#### Engine structures

| Structure | Principle | Use in Patitas | Main operations / complexity |
| --- | --- | --- | --- |
| `Node` | Sequential building block | Stores `data` and `next` reference for linked structures. | Create/access fields: O(1). |
| `linkedList` | Sequential (singly linked) | Stores each pet's clinical history in order. | `addEnd`/`addBegining`: O(1); `search`/`insertAfter`/`delete`/`indexOf`/`insertAt`/`iterate`/`toArray`: O(n); `isEmpty`/`getSize`: O(1). |
| `Queue` | FIFO | Reception turns; first arrival is attended first within a queue. | `enqueue`/`dequeue`/`peek`/`isEmpty`/`getSize`: O(1). |
| `Stack` | LIFO | Undo/redo action history; last action is reverted first. | `push`/`pop`/`peek`/`isEmpty`/`getSize`: O(1). |
| `clinicalRecord` (`Map` + lists) | Indexed access + sequential history | Indexes one linked history per pet name. | Map lookup/create + `addEnd`: O(1) average. |
| `Reception` | Priority over two FIFOs | Urgency queue before general queue, FIFO inside each. | `registerArrival`/`callNext`/`hasWaitingTurns`: O(1). |
| `Editor` | Reversible actions (two stacks) | Registers/removes attentions and supports undo/redo. | `add`/`undo`/`redo`: O(1) stack ops + list operation used; `remove`: O(n) to locate by condition. |

---

## Miniretos 9-12

### Minireto 9

#### Recursive design (written before implementation)

| Function | Base case | Reduction | Combination |
| --- | --- | --- | --- |
| `countServices(category)` | A category with empty `subcategories` adds only its own `services.length`; the loop does nothing. | `for...of` over `subcategories`, calling `countServices(subcategory)`. | `total += recursiveResult` for every subcategory. |
| `listCatalog(category, level)` | A category with empty `services` and `subcategories` only prints its own name. | `for...of` over `services` and `subcategories`, calling `listCatalog(subcategory, level + 1)`. | Sequential output with deeper indentation using `" ".repeat((level + 1) * 2)`. |
| `depth(category)` | A category without `subcategories` has depth `1` (its own level). | `for...of` over `subcategories`, calling `depth(subcategory)`. | `maxDepth = Math.max(maxDepth, subcategoryDepth + 1)`. |

Depth convention: the root catalog is level 1. Original expected values: `countServices(catalog) = 9`, `depth(catalog) = 3`. After adding `Oftalmología` inside `Consultas > Especializada`: `countServices(extendedCatalog) = 10`, `depth(extendedCatalog) = 4`.

#### `countServices` call stack for `Cirugías`

    push countServices(Cirugías)
      current services = 0

      push countServices(Esterilización)
        current services = 2
        no subcategories -> return 2
      pop countServices(Esterilización)

      push countServices(Limpieza dental)
        current services = 1
        no subcategories -> return 1
      pop countServices(Limpieza dental)

      combine 0 + 2 + 1 = 3
      return 3
    pop countServices(Cirugías)

Result: `countServices(Cirugías) = 3`.
Maximum stack depth for this call: 2.

#### Verification results in minireto 9

| Scenario | `countServices` | `depth` | New subcategory |
| --- | ---: | ---: | --- |
| Original `catalog` | 9 | 3 | No |
| `extendedCatalog` | 10 | 4 | `Oftalmología` under `Consultas > Especializada` |

`listCatalog` prints the original hierarchy with 2 spaces per level and, in the extended catalog, shows `Oftalmología` with its service and price. The recursive functions were not changed when the new subcategory was added.

---

### Minireto 10

#### Recursive search and package design

| Function | Base case / stop | Reduction | Combination |
| --- | --- | --- | --- |
| `findService(category, name)` | Returns immediately when a service matches; returns `null` after all services/subcategories are checked. | `for...of` over `services`, then `for...of` over `subcategories` with recursive calls. | Early `return` of the first match; no later branch is visited. |
| `servicePath(category, name)` | Returns `null` when no branch contains the service. | Helper `buildServicePath(category, name, path)` copies the current path and calls itself on each subcategory. | The found branch returns `[...currentPath, service.name]` immediately. |
| `packagePrice(category)` | Empty category: recursive sum returns `0`. | Helper `sumServices(category)` recursively adds services from all levels. | The discount is applied once in the public function, after the full subtotal is computed. |
| `servicesInRange(category, min, max)` | Empty result when no service is in the inclusive range. | `for...of` over services and recursive calls over subcategories. | Results from each branch are concatenated into one array. |

#### Common error: applying the discount inside every recursive call

Wrong idea: return `sum * 0.9` from every recursive call.

For `Cirugías`:

    Esterilización: (280000 + 350000) * 0.9 = 567000
    Limpieza dental: 150000 * 0.9 = 135000
    Cirugías: (567000 + 135000) * 0.9 = 631800

Correct calculation:

    Subtotal = 280000 + 350000 + 150000 = 780000
    Discount = 780000 * 0.10 = 78000
    Final price = 780000 - 78000 = 702000

The wrong result `631800` equals `780000 * 0.9 * 0.9`: the discount was applied twice. Nested services would receive even more stacked discounts. The fix is to separate `sumServices` (recursive, no discount) from `packagePrice` (single final discount).

#### Verification results in minireto 10

| Function / case | Expected | Result |
| --- | --- | --- |
| `findService(catalog, "Rabia")` | `{ name: "Rabia", price: 45000 }` | Found in `Vacunas` |
| `findService(catalog, "Gata")` | `{ name: "Gata", price: 280000 }` | Found in `Cirugías > Esterilización` |
| `findService(catalog, "Peluquería")` | `null` | Not found |
| `servicePath(catalog, "Gata")` | `["Patitas", "Cirugías", "Esterilización", "Gata"]` | Matches |
| `servicePath(catalog, "Peluquería")` | `null` | Not found |
| `packagePrice(Cirugías)` | `702000` | Subtotal `780000`, one 10% discount |
| `packagePrice(empty category)` | `0` | No services |
| `servicesInRange(catalog, 80000, 150000)` | 5 services | `Consulta a domicilio`, `Dermatología`, `Cardiología`, `Con anestesia`, `Triple felina` |
| `servicesInRange(catalog, 500000, 600000)` | `[]` | No matches |

`findService` stops immediately after the first match because it returns from the service loop and from the recursive subcategory branch without continuing the remaining traversal.

---

### Minireto 11

#### Recursive linked list design (written before implementation)

A linked list is already recursive: a node followed by a smaller linked list. Every helper receives the current node and stops when `node === null`.

| Function | Base case | Reduction | Combination |
| --- | --- | --- | --- |
| `countNodesRecursive(node)` | `null` returns `0`. | Calls itself with `node.next`. | `1 + recursiveResult`. |
| `sumCostsRecursive(node)` | `null` returns `0`. | Calls itself with `node.next`. | `attention.cost + recursiveResult`. |
| `findNodeRecursive(node, condition)` | `null` returns `null`; a match returns the current node. | Calls itself with `node.next`. | First non-`null` result wins; later nodes are not visited. |
| `printNodeReverse(node, callback)` | `null` returns without printing. | Calls itself with `node.next` before the callback. | Callback runs while the call stack unwinds, so tail prints first. |

`printReverse` does not allocate an array or an explicit `Stack`. The JavaScript runtime pushes one frame per node; those frames wait in LIFO order and perform the reverse traversal for us.

#### Verification results

| Pet | Size iterative / recursive | Cost iterative / recursive | Vaccination match | Reverse order |
| --- | --- | --- | --- | --- |
| Lola | `3 / 3` | `275000 / 275000` | Same object | `20/05`, `15/03`, `02/02` |
| Toby | `3 / 3` | `265000 / 265000` | Same object | `05/04`, `12/01`, `10/01` |
| Mía | `2 / 2` | `280000 / 280000` | `null / null` | `25/02`, `18/02` |

#### 100,000-node call stack overflow

With 100,000 generated attentions:

    Cached size: 100000
    Iterative traversal size: 100000
    Recursive size error: RangeError: Maximum call stack size exceeded

The iterative traversal keeps one `current` variable and one `total`, so its extra memory is O(1). The recursive version needs one frame per node before it can reach the `null` base case and start returning. That is O(n) call-stack memory. Node.js has a finite stack, so it throws `RangeError` long before 100,000 frames are reached. The exact depth where it fails depends on the Node.js version; the cause is linear stack growth, not the data itself.

#### Complexity comparison

| Operation | Iterative time | Iterative memory | Recursive time | Recursive memory |
| --- | --- | --- | --- | --- |
| `size` | O(1) with cached `getSize()`; O(n) if counted by traversal | O(1) | O(n) | O(n) call stack |
| `total cost` | O(n) with `iterate()` | O(1) | O(n) | O(n) call stack |
| `search` | O(n), with early exit | O(1) | O(n), with early exit | O(n) worst-case call stack |
| `reverse print` | O(n) with `toArray().reverse()` helper | O(n) heap | O(n) | O(n) call stack |

#### Final decision for the engine

| Operation | Official version | Reason |
| --- | --- | --- |
| `size` | Iterative `getSize()` | It is already O(1) because the list maintains `size`; recursion adds O(n) stack and can overflow. |
| `total cost` | Existing iterative `iterate()` accumulator | Same time, O(1) memory, and safe for long histories. |
| `search` | Existing iterative `search()` / `findNode()` | Keeps early exit without growing the stack. |
| `reverse print` | Iterative helper with explicit array/stack when reversal is needed | Heap growth is visible and controllable; the call stack is not. `printReverse()` stays as the exercise implementation for short, controlled histories. |

All recursive methods remain available for design demonstration and verification, but `report.js`, `simulation.js` and `clinicalRecord.js` keep using the iterative engine methods.

### Minireto 12

#### Final integration summary

| MiniReto | Built | Structure chosen | Why |
| --- | --- | --- | --- |
| 1 | Attention node chain | `Node` | Direct `data`/`next` links model a sequential history without indexes. |
| 2 | Add at beginning/end | `linkedList` with `head` and tail `queue` | Both ends are O(1); no array shifting. |
| 3 | Search, insertAfter, delete | `linkedList` iterative traversal | Stable references and O(1) relinking; traversal is O(n). |
| 4 | List vs array decision | `linkedList` for histories | Histories grow/read sequentially; array `shift` and middle edits are O(n). |
| 5 | FIFO turn queue | `Queue` (linked nodes) | `enqueue`/`dequeue` are O(1); avoids array `shift`. |
| 6 | Morning reception | Two `Queue`s in `Reception` | Urgency before general, FIFO inside each type. |
| 7 | Undo/redo | Two `Stack`s in `Editor` | LIFO matches “last action first”; push/pop are O(1). |
| 8 | Full simulation | `Editor` + `clinicalRecord` + `Reception` + `simulation` | Separates domain responsibilities and exercises the whole engine. |
| 9 | Service hierarchy | Nested objects + recursive catalog functions | The catalog is a tree, so recursion maps to its shape. |
| 10 | Search, path, package, range | Recursive helpers + one final discount | Finds nested services; applying discount once avoids `631800`. |
| 11 | Recursive list operations | Iterative methods kept as official | Recursive list traversal uses O(n) call stack and overflowed at 100,000 nodes. |
| 12 | v1.0 release | `demo.js`, `src/structure`, `src/domain`, `test/todo.js` | One command demonstrates the product; one command gates correctness. |

#### Representative commit per MiniReto

| MiniReto | Commit |
| --- | --- |
| 1 | `018a3b9` feat(Node):Add initial implementations of Node class |
| 2 | `8ea6937` feat(list): New methods for list; `e5636ec` feat(list): Implement buildList and runCase functions for linked list operations |
| 3 | `9132a9c` feat(linkedList): Add search, insertAfter, and delete methods; update tests and nodes |
| 4 | `93f005f` docs(README, bitacora): Update documentation for clarity. |
| 5 | `420a5f1` feat(queue): Add FIFO queue with enqueue and dequeue; `12e8807` test(queue): Add FIFO cases and array benchmark |
| 6 | `625555d` feat(reception): Add two-queue priority dispatch; `127c6e3` feat(simulation): Simulate priority reception by time events |
| 7 | `09af0e1` feat(stack): Add LIFO stack with constant-time operations; `b01269b` feat(editor): Add undo and redo actions over clinical record |
| 8 | `f39ea69` feat(simulation): Integrate editor history and empty-room validation; `9e17e6f` feat(v0.2): The entire engine of Patitas v0.2 completed |
| 9 | `3026805` docs(bitacora): Add recursive catalog design; `c41a37f` feat(catalog): Add nested service catalog and recursive functions |
| 10 | `7ad5253` docs(bitacora): Add recursive search design and discount error analysis; `8ec22fb` feat(catalog): Add recursive search, path, package and range functions |
| 11 | `2c83815` docs(bitacora): Add recursive linked list design; `491ae34` feat(linkedList): Add recursive history operations; `a9ff673` test(list): Compare recursive and iterative linked list operations |
| 12 | pending local commit for v1.0 release artifacts |

No history was squashed; each MiniReto keeps at least one representative commit.
