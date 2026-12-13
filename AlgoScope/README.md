# AlgoScope

A simulation website project for **Tools and Techniques for Data Science** course. The interface follows the lesson layout, isometric illustration style, and manual step navigation of [Byte-Sized Algorithms](https://byte-sized-algorithms.vercel.app/). 

## Run locally

Follow the instructions for your operating system. Replace the example folder path with your own project folder. Keep the terminal in that folder when running commands.

### macOS

Open **Terminal** and move into the project folder:

```sh
cd "/path/to/algoscope"
```

**Method 1 — Python:** Requires Python 3. Start the website with:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

**Method 2 — npm:** Requires Node.js with npm and Python 3 available as `python3`. From the same project folder, run:

```sh
npm start
```

### Linux

Open your **terminal** and move into the project folder:

```sh
cd "/path/to/algoscope"
```

**Method 1 — Python:** Requires Python 3. Start the website with:

```sh
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

**Method 2 — npm:** Requires Node.js with npm and Python 3 available as `python3`. From the same project folder, run:

```sh
npm start
```

### Windows

Open **PowerShell** or **Windows Terminal** and move into the project folder:

```powershell
cd "C:\path\to\algoscope"
```

**Method 1 — Python:** Requires Python 3. If you use the Windows Python launcher, run:

```powershell
py -m http.server 4173 --bind 127.0.0.1 --directory dist
```

If your installation uses the `python` command instead, replace `py` with `python` and ensure it runs Python 3.

**Method 2 — npm:** Requires Node.js with npm and Python 3 available specifically as `python3`, because that is the command used by the npm script. From the same project folder, run:

```powershell
npm start
```

If Windows only recognizes Python as `py` or `python`, use Method 1. On every platform, `npm start` is a shortcut for the Python server; you do not need to run `npm install`.

### Open and stop the website

With either method, open [http://127.0.0.1:4173](http://127.0.0.1:4173) in a modern browser. This address works on the computer running the server, after the command has started. Keep the terminal open while using the website, and press **Ctrl+C** in that terminal to stop the server. Codex and a ChatGPT account are not required to run the downloaded project.

Run only one method at a time: both use port 4173. Serve the files over HTTP rather than opening `index.html` directly because the application uses JavaScript modules.

## Course

AlgoScope lists **79 lesson names across 14 modules**. The table follows the sidebar order.

| Module | Count | Status | Lessons |
| --- | --- | --- | --- |
| Foundations | 4 | Listed only | Big-O Notation, Memory & Pointers, Recursion, Divide & Conquer |
| Arrays & Strings | 10 | Working | Arrays, Dynamic Arrays, Two Pointers, Sliding Window, Prefix Sums, Maximum Subarray, Merge Intervals, Pattern Matching, KMP Search, 2D Arrays |
| Linked Lists | 6 | Listed only | Singly Linked Lists, Doubly Linked Lists, Fast & Slow Pointers, Reversing a List, Merging Sorted Lists, LRU Cache |
| Stacks & Queues | 7 | Listed only | Stacks, Balanced Brackets, Queues, Circular Buffer, Deques, Monotonic Stack, Monotonic Queue |
| Hashing | 5 | Working | Hash Tables, Collision Handling, Resizing & Rehashing, Sets & Maps, Bloom Filters |
| Trees | 4 | Working | Binary Trees, Tree Traversals, Binary Search Trees, BST Deletion |
| Heaps | 6 | Listed only | Binary Heaps, Building a Heap, Priority Queues, Top-K Problems, Median of a Stream, Heap Sort |
| Graphs | 13 | Listed only | Graph Representation, Breadth-First Search, Depth-First Search, Connected Components, Cycle Detection, Topological Sort, Strongly Connected Components, Shortest Paths, Bellman–Ford, Floyd–Warshall, Union-Find, Minimum Spanning Trees, Prim’s Algorithm |
| Sorting & Searching | 5 | Working | Bubble Sort, Merge Sort, Radix Sort, Linear Search, Binary Search |
| Greedy Algorithms | 3 | Working | Interval Scheduling, Huffman Coding, When Greedy Fails |
| Backtracking | 4 | Listed only | Subsets, Permutations, N-Queens, Solving a Maze |
| Dynamic Programming | 8 | Listed only | Memoization, Tabulation, Grid Paths, Knapsack, Coin Change, Longest Increasing Subsequence, Sequences, Edit Distance |
| Bit Manipulation | 3 | Listed only | Bits & Masks, Bit Tricks, Bitsets |
| Hard Problems | 1 | Listed only | P vs NP |

The sidebar heading, bottom progress counter and bar, and Progress tab all use the same total of **79**. Only the current lesson’s module starts expanded in the sidebar; opening another module collapses the previous one.

The Progress tab shows all 14 modules and all 79 names in sidebar order. Each working lesson has a diagram, numbered teaching steps, Back/Next navigation, highlighted pseudocode, and relevant statistics. There are no playback or speed controls. Arrow keys also move between steps when an editable field is not focused.

Supporting pages include 27 practice questions, a complexity cheatsheet, nine tracing challenges, and saved progress. Search opens with its header button or Cmd/Ctrl+K. A dark theme and a mobile course drawer are included. Collision Handling has separate chaining and linear-probing modes, each with its own teaching sequence.


## Implementation

- `dist/index.html`: application entry point.
- `dist/style.css`: responsive interface and illustration styles.
- `dist/lessons.mjs`: course metadata, pseudocode, questions, and complete lesson states.
- `dist/diagrams.mjs`: shared SVG isometric blocks, arrays, buckets, text, matrices, and trees.
- `dist/advanced-lessons.mjs`: hashing and greedy lesson states, pseudocode, questions, and algorithms.
- `dist/extra-lessons.mjs`: Two Pointers, Prefix Sums, Maximum Subarray, Merge Intervals, Pattern Matching, and Bloom Filters, with their algorithms and questions.
- `dist/extra-diagrams.mjs`: pointer markers, prefix rows, current/best runs, interval unions, pattern alignments, and Bloom bit vectors.
- `dist/advanced-diagrams.mjs`: hash tables, rehashing, sets/maps, interval timelines, and Huffman forests.
- `dist/app.mjs`: routing, rendering, controls, search, practice, and local progress.
- `dist/course-catalog.mjs`: the complete 14-module sidebar outline and availability status.
- `tests/algorithms.test.mjs`: original algorithm correctness checks and smoke checks for all 27 lesson diagrams.
- `tests/hashing-greedy.test.mjs`: collision, rehash, set/map, interval, Huffman, and greedy counterexample checks.
- `tests/extra-lessons.test.mjs`: exhaustive small-input and boundary checks for the six added algorithms, plus their lesson integration.
- `.openai/hosting.json`: static Site deployment configuration.

The browser hash identifies the lesson and its step, for example `#/merge-sort/4`. Lesson factories return independent state snapshots. The interface displays the selected snapshot; it does not rely on an animation timer. SVG transitions illustrate changes between states. Reduced-motion preferences are respected. Complexity labels describe the taught algorithms, excluding the visualization’s saved snapshots.

Progress and selected search/traversal settings are saved in browser local storage. The application has no database or account system. The optional Inter font loads from Google Fonts; the interface uses system fonts when it is unavailable. All lesson functionality is local after the application files load.


