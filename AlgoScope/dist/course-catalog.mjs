import {groups} from './lessons.mjs';

// Sidebar-only course outline. Only the five existing groups have runnable lessons.
const available=id=>({...groups.find(group=>group.id===id),available:true});
const upcoming=(id,name,lessons)=>({id,name,lessons,available:false});

export const courseSections=[
 upcoming('foundations','Foundations',[
  'Big-O Notation','Memory & Pointers','Recursion','Divide & Conquer'
 ]),
 available('arrays'),
 upcoming('linked-lists','Linked Lists',[
  'Singly Linked Lists','Doubly Linked Lists','Fast & Slow Pointers',
  'Reversing a List','Merging Sorted Lists','LRU Cache'
 ]),
 upcoming('stacks-queues','Stacks & Queues',[
  'Stacks','Balanced Brackets','Queues','Circular Buffer','Deques',
  'Monotonic Stack','Monotonic Queue'
 ]),
 available('hashing'),
 available('trees'),
 upcoming('heaps','Heaps',[
  'Binary Heaps','Building a Heap','Priority Queues','Top-K Problems',
  'Median of a Stream','Heap Sort'
 ]),
 upcoming('graphs','Graphs',[
  'Graph Representation','Breadth-First Search','Depth-First Search',
  'Connected Components','Cycle Detection','Topological Sort',
  'Strongly Connected Components','Shortest Paths','Bellman–Ford',
  'Floyd–Warshall','Union-Find','Minimum Spanning Trees','Prim’s Algorithm'
 ]),
 available('sorting'),
 available('greedy'),
 upcoming('backtracking','Backtracking',[
  'Subsets','Permutations','N-Queens','Solving a Maze'
 ]),
 upcoming('dynamic-programming','Dynamic Programming',[
  'Memoization','Tabulation','Grid Paths','Knapsack','Coin Change',
  'Longest Increasing Subsequence','Sequences','Edit Distance'
 ]),
 upcoming('bit-manipulation','Bit Manipulation',[
  'Bits & Masks','Bit Tricks','Bitsets'
 ]),
 upcoming('hard-problems','Hard Problems',['P vs NP'])
];

export const moduleNumber=id=>courseSections.findIndex(section=>section.id===id)+1;
