# Bitacora

Space where technical decisions and deliverables are explained regarding.

## Miniretos 1-4

    Here are the works for the first day.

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

### Minireto 3

linkedList.js methods:

`Constructor`: O(1)  
`addEnd`: O(1)  
`addBegining`: O(1)  
`search`: O(n)  
`insertAfter`: O(n)  
`delete`: O(n)  
`iterate`: O(n)  
`toArray`: O(n)  
`isEmpty`: O(1)  
`getSize`: O(1)  

---

list.js methods:

`buildList`: O(n)  
`snapshot`: O(n)  
`runcase`: O(n)

---

#### Why removing the tail in a singly linked list requires transversing it?

Because in a singly linked list `queue` is in the last node and for delete `queue` is necesary the previous node.

### Minireto 4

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
