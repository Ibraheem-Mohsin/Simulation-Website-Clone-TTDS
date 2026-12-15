import {arrayExtras,extraFactories} from './extra-lessons.mjs';
import {advancedGroups,advancedLessons,advancedFactories} from './advanced-lessons.mjs';
const extraById=Object.fromEntries(arrayExtras.map(lesson=>[lesson.id,lesson]));
// Every lesson frame is a complete immutable teaching state. Navigation has no timer.
export const groups = [
  {id:'sorting',name:'Sorting & Searching',lessons:['bubble-sort','merge-sort','radix-sort','linear-search','binary-search']},
  {id:'arrays',name:'Arrays & Strings',lessons:['arrays','dynamic-arrays','two-pointers','sliding-window','prefix-sums','maximum-subarray','merge-intervals','pattern-matching','kmp','matrices']},
  {id:'trees',name:'Trees',lessons:['binary-trees','tree-traversals','binary-search-trees','bst-deletion']},
  ...advancedGroups
];
const define=(id,title,group,description,time,space,code,question,choices,answer,why)=>({id,title,group,description,time,space,code:code.split('\n'),quiz:{question,choices,answer,why}});
export const lessons = [
 define('bubble-sort','Bubble Sort','sorting','Neighbour by neighbour, put a sequence in order.','O(n²)','O(1)',`bubble_sort(a):
  for end from n − 1 down to 1:
    swapped ← false
    for i from 0 to end − 1:
      if a[i] > a[i + 1]:
        swap a[i] and a[i + 1]
        swapped ← true
    if not swapped: stop`, 'After one complete left-to-right pass, what is guaranteed?', ['Every item is sorted','The largest item is at the right end','The smallest item is at the right end'],1,'Each comparison moves the larger neighbour right. The largest value reaches the end of the unsorted section.'),
 define('merge-sort','Merge Sort','sorting','Split a large problem. Merge small, sorted answers.','O(n log n)','O(n)',`merge_sort(a):
  if length(a) ≤ 1: return a
  left ← merge_sort(first half)
  right ← merge_sort(second half)
  while both halves have items:
    take the smaller front item
    append it to the output
  append any remaining items
  return output`, 'Why take the left item when two front values are equal?', ['To preserve the order of equal values','To use no extra memory','To skip the rest of the merge'],0,'Choosing the left item on a tie preserves relative order, making this merge stable.'),
 define('radix-sort','Radix Sort','sorting','Use stable digit buckets instead of comparing keys.','O(d(n + b))','O(n + b)',`radix_sort(a):
  place ← 1
  while place ≤ largest value:
    make buckets 0 through 9
    for each value in a, in order:
      digit ← floor(value / place) mod 10
      append value to bucket[digit]
    a ← concatenate buckets in order
    place ← place × 10`, 'Why must each digit pass be stable?', ['To keep the order established by earlier digits','To avoid reading digits','To compare every pair of values'],0,'A stable pass preserves earlier digit ordering among values with the same current digit.'),
 define('linear-search','Linear Search','sorting','Look at each item until the target appears.','O(n)','O(1)',`linear_search(a, target):
  for i from 0 to n − 1:
    compare a[i] with target
    if a[i] = target:
      return i
  return not_found`, 'An absent target in an array of n items requires how many checks?', ['1','log₂ n','n'],2,'Without ordering information, every item must be checked before absence is established.'),
 define('binary-search','Binary Search','sorting','A sorted sequence lets you rule out half at a time.','O(log n)','O(1)',`binary_search(a, target):
  lo ← 0; hi ← n − 1
  while lo ≤ hi:
    mid ← floor((lo + hi) / 2)
    if a[mid] = target: return mid
    if a[mid] < target: lo ← mid + 1
    else: hi ← mid − 1
  return not_found`, 'What must be true before using this binary search?', ['The array has an even length','The array is sorted in ascending order','The target is already present'],1,'The sorted order is what makes discarding a whole half safe.'),
 define('arrays','Arrays','arrays','Indexed cells make direct access simple.','O(1) access · O(n) insert','O(n) storage',`read(i):
  return a[i]
insert(i, x):
  for j from size down to i + 1:
    a[j] ← a[j − 1]
  a[i] ← x; size ← size + 1
remove(i):
  shift later items one cell left
  size ← size − 1
append(x):
  if size < capacity: a[size++] ← x`, 'Why is inserting in the middle usually O(n)?', ['Finding an index takes n steps','Later values may need to shift','Reading a cell is slow'],1,'Access is direct, but making a gap may require moving the entire suffix.'),
 define('dynamic-arrays','Dynamic Arrays','arrays','Follow an append through a resize, and see why doubling keeps the total work small.','O(1) amortized append','O(n)',`append(x):
  if size = capacity:
    new ← allocate(2 × capacity)
    for i from 0 to size − 1:
      new[i] ← old[i]
    buffer ← new
    capacity ← 2 × capacity
  buffer[size] ← x
  size ← size + 1`, 'What is the cost of an append that triggers copying n existing values?', ['O(1) worst case','O(log n)','O(n) for that append'],2,'A resize copies n values. With geometric growth, many appends together still have constant amortized cost.'),
 extraById['two-pointers'],
 define('sliding-window','Sliding Window','arrays','Reuse a running sum as a fixed-width window moves.','O(n)','O(1)',`max_window_sum(a, k):
  sum ← total of the first k values
  best ← sum
  for right from k to n − 1:
    sum ← sum − a[right − k]
    sum ← sum + a[right]
    best ← max(best, sum)
  return best`, 'How do we update a fixed-width window sum?', ['Recalculate all k values','Subtract the outgoing value and add the incoming value','Add both the outgoing and incoming values'],1,'Only two values change membership. The other values are already included in the running sum.'),
 ...['prefix-sums','maximum-subarray','merge-intervals','pattern-matching'].map(id=>extraById[id]),
 define('kmp','KMP Search','arrays','Remember a matching prefix when a mismatch occurs.','O(n + m)','O(m)',`kmp(text, pattern):
  lps ← longest_prefix_suffix(pattern)
  i ← 0; j ← 0
  while i < length(text):
    if text[i] = pattern[j]:
      i ← i + 1; j ← j + 1
      if j = length(pattern): return i − j
    else if j > 0: j ← lps[j − 1]
    else: i ← i + 1
  return not_found`, 'On a mismatch after a partial match, KMP does what?', ['Resets the text pointer to zero','Uses the prefix table while keeping the text pointer','Always skips the whole pattern'],1,'The prefix table identifies a useful shorter match. The text pointer never moves backward.'),
 define('matrices','2D Arrays','arrays','Locate a cell with a row and a column.','O(1) access · O(rc) scan','O(rc) storage',`row_major_index(row, column, columns):
  return row × columns + column

for row from 0 to rows − 1:
  for column from 0 to columns − 1:
    visit grid[row][column]

neighbours(r, c):
  try (r−1,c), (r+1,c), (r,c−1), (r,c+1)
  keep only coordinates inside the grid`, 'In a row-major grid with 4 columns, what is the flat index of [1][2]?', ['3','6','7'],1,'Zero-based row-major indexing gives 1 × 4 + 2 = 6.'),
 define('binary-trees','Binary Trees','trees','A root, two possible children, and smaller trees within.','O(n) full traversal','O(n) storage',`node:
  value
  left  // node or empty
  right // node or empty

height(node):
  if node is empty: return −1
  return 1 + max(height(left), height(right))`, 'What makes a tree binary?', ['Its values must be 0 or 1','Every node has exactly two children','Every node has at most two children'],2,'A node may have zero, one, or two children. Binary trees do not automatically impose a value ordering.'),
 define('tree-traversals','Tree Traversals','trees','One tree, four useful orders of visiting.','O(n)','DFS O(h) · BFS O(w)',`preorder(node):
  visit node; walk left; walk right
inorder(node):
  walk left; visit node; walk right
postorder(node):
  walk left; walk right; visit node
levelorder(root):
  queue ← [root]
  while queue is not empty:
    node ← remove front; visit node
    append its children to queue`, 'Which traversal visits a binary search tree in sorted order?', ['Preorder','Inorder','Postorder'],1,'Inorder visits the smaller left subtree, the node itself, then the larger right subtree.'),
 define('binary-search-trees','Binary Search Trees','trees','Smaller keys on the left. Larger keys on the right.','O(h) · worst O(n)','O(n) storage',`search(node, key):
  if node is empty: return not_found
  if key = node.value: return node
  if key < node.value: search left
  else: search right

insert(node, key):
  follow the same comparisons
  attach a leaf at the first empty link`, 'What can happen when sorted keys are inserted into an ordinary BST?', ['The tree always balances itself','The tree can become a chain','Insertion becomes impossible'],1,'An ordinary BST does not rebalance itself. A chain has height n − 1 and can need linear-time searches.'),
 define('bst-deletion','BST Deletion','trees','Remove a key while preserving the ordering rule.','O(h) · worst O(n)','O(h) recursive',`delete(node, key):
  search for key in the proper subtree
  if node has no children: remove it
  if node has one child: promote that child
  if node has two children:
    successor ← smallest node in right subtree
    replace node.value with successor.value
    delete successor from its old position
  return updated subtree`, 'For a node with two children, which replacement preserves BST order?', ['Any leaf','The smallest key in its right subtree','Its largest descendant on either side'],1,'The inorder successor is the smallest larger key. Its old occurrence must also be removed.')
 ,...advancedLessons
];
export const byId=Object.fromEntries(lessons.map(l=>[l.id,l]));
const clone=x=>structuredClone(x);
const frame=(title,body,scene,extra={})=>({title,body,scene:clone(scene),tag:'CONCEPT',lines:[],stats:{},...extra});
const arr=(values,extra={})=>({kind:'array',values:[...values],active:[],done:[],...extra});
const base=[5,2,8,3,1,6];
const pairStats=(comparisons,swaps)=>({Comparisons:comparisons,Swaps:swaps,'Worst-case time':'O(n²)'});

export function bubbleFrames(input=base){
 const a=input.map((v,id)=>({v,id})); let comparisons=0,swaps=0; const scene=(extra={})=>arr(a.map(x=>x.v),{ids:a.map(x=>x.id),...extra});
 const out=[frame('Order from local decisions',"Start with an unsorted row and compare values in neighbouring cells. Whenever the left value is larger, exchange the two. A pass repeats this decision from left to right, carrying the largest remaining value toward the end. Follow the highlighted cells and counters to see how these small decisions build a sorted sequence.",scene(),{tag:'PROBLEM',lines:[1],note:'The numbers are unsorted. Follow how the largest value travels to the right.',stats:pairStats(0,0)})];
 for(let end=a.length-1;end>0;end--){let changed=false;
  for(let i=0;i<end;i++){
   comparisons++;
   if(end===a.length-1 && i===0) out.push(frame('Compare the neighbours',`Compare the values at indices ${i} and ${i+1}: ${a[i].v} is ${a[i].v>a[i+1].v?'larger':'not larger'} than ${a[i+1].v}. ${a[i].v>a[i+1].v?'They are in the wrong order for an ascending sequence, so the next action is to swap them.':'Their order is already correct, so they can stay in place.'} This check increases the comparison count; the swap count changes only if values actually move.`,scene({active:[i,i+1]}),{tag:'COMPARE',lines:[4,5],stats:pairStats(comparisons,swaps)}));
   if(a[i].v>a[i+1].v){[a[i],a[i+1]]=[a[i+1],a[i]];swaps++;changed=true;
    if(end===a.length-1 && i===0)out.push(frame('Put the smaller value first',"Exchange the two highlighted values so the smaller one comes first. This repairs the order of this pair, but it does not finish sorting the row. Continue with the next pair to the right. The larger value can take part in another comparison and keep moving toward its final position.",scene({active:[i,i+1]}),{tag:'SWAP',lines:[6,7],stats:pairStats(comparisons,swaps)}));
   }
  }
  const done=Array.from({length:a.length-end},(_,i)=>end+i);
  out.push(frame(`Pass ${a.length-end}: a value settles`,`The pass has finished, and ${a[end].v} is settled at index ${end}. Each neighbouring comparison allowed the larger value to continue right, so nothing in the remaining unsorted section is larger than this settled value. The counters include the whole pass. On the next pass, skip the settled suffix and stop one cell earlier.`,scene({done}),{tag:'PASS COMPLETE',lines:[2,4],stats:pairStats(comparisons,swaps)}));
  if(!changed){out.push(frame('No swaps means we can stop',"An entire pass completed without exchanging any neighbours. That means every adjacent pair in the remaining section is already in ascending order, so another pass cannot improve it. Stop here rather than repeating the comparisons. With this check, an already sorted input needs only one pass, giving O(n) best-case time.",scene({done:a.map((_,i)=>i)}),{tag:'EARLY EXIT',lines:[8],stats:pairStats(comparisons,swaps)}));break;}
 }
 out.push(frame('Sorted, one neighbour at a time',"Every value is now in its final position. In the worst case, Bubble Sort performs roughly n passes of up to n comparisons, giving O(n²) time. It rearranges values in place using O(1) extra storage. Because equal neighbours are left alone, their original relative order is preserved: this version is stable.",scene({done:a.map((_,i)=>i)}),{tag:'RECAP',lines:[8],note:'Worst case: O(n²) time. Best case with early exit: O(n). Extra space: O(1).',stats:pairStats(comparisons,swaps)}));return out;
}

export function mergeFrames(input=[5,2,8,3,1,6,4,7]){
 let comparisons=0,writes=0; const a=[...input],mid=Math.floor(a.length/2),rows=(r)=>({kind:'merge',rows:r}),stat=()=>({Comparisons:comparisons,'Array writes':writes,'Extra storage':'O(n)'});
 const out=[frame('A problem that becomes smaller',"Merge Sort builds a sorted answer by dividing the row into smaller sections. It sorts those sections independently, then combines them without starting over. The useful observation is that two already sorted sequences can be merged in one forward scan, even when their values are interleaved.",arr(a),{tag:'PROBLEM',lines:[1],stats:stat()}),frame('Split into two halves',"Divide the current sequence near its middle. Apply the same splitting rule to the left and right halves, then to each of their halves. These recursive calls continue until a section contains at most one value. The diagram shows the first split; later steps summarize the smaller splits and merges.",rows([{label:'Left half',values:a.slice(0,mid)},{label:'Right half',values:a.slice(mid)}]),{tag:'DIVIDE',lines:[2,3,4],stats:stat()}),frame('One value is already sorted',"A sequence containing one value is already sorted, so the recursion can stop there. An empty sequence is also a base case. These small answers let the process reverse direction: instead of splitting further, combine neighbouring sorted runs into larger sorted runs until the original problem has been rebuilt.",rows([{label:'Single-element runs',values:a,gaps:true}]),{tag:'BASE CASE',lines:[2],stats:stat()})];
 function sort(v){if(v.length<=1)return v;const k=Math.floor(v.length/2),l=sort(v.slice(0,k)),r=sort(v.slice(k));let i=0,j=0,o=[];while(i<l.length&&j<r.length){comparisons++;o.push(l[i]<=r[j]?l[i++]:r[j++]);writes++;}while(i<l.length){o.push(l[i++]);writes++;}while(j<r.length){o.push(r[j++]);writes++;}return o;}
 const l=sort(a.slice(0,mid)),r=sort(a.slice(mid));
 out.push(frame('The smaller merges are complete',"The recursive work inside both halves is complete. Each source row is now sorted, while the output row is empty. Compare only the first unused value in each source: every later value in that source is at least as large. This makes the next output choice possible without searching through either row.",rows([{label:'Sorted left',values:l},{label:'Sorted right',values:r},{label:'Output',values:Array(a.length).fill(null)}]),{tag:'MERGE',lines:[3,4,5],stats:stat()}));
 let i=0,j=0,o=[];
 while(i<l.length||j<r.length){let picked;if(i<l.length&&j<r.length){comparisons++;picked=l[i]<=r[j]?l[i++]:r[j++];}else picked=i<l.length?l[i++]:r[j++];o.push(picked);writes++;
  if(o.length===1||o.length===Math.ceil(a.length/2)||o.length===a.length)out.push(frame(o.length===a.length?'The merged answer':'Take the smaller front',`Write ${picked} into the next output position. The output now holds ${o.length} of ${a.length} values in order. Each choice takes the smaller available front value; when one source runs out, copy the remaining values from the other. ${o.length===a.length?'Both sources are exhausted, so this merge is complete.':'The faded source cells have already been used and are skipped on the next choice.'}`,rows([{label:'Left source',values:l,active:[i],dimBefore:i},{label:'Right source',values:r,active:[j],dimBefore:j},{label:'Output',values:[...o,...Array(a.length-o.length).fill(null)],done:o.map((_,k)=>k)}]),{tag:'COMBINE',lines:[5,6,7,8],stats:stat()}));
 }
 out.push(frame('Linear work at each level',"Splitting a sequence in half produces about log₂ n levels. Across any one merge level, the runs together contain n values, and each value is copied forward once at that level. The total time is therefore O(n log n). This implementation uses O(n) auxiliary storage and preserves equal-value order by taking from the left source first.",arr(o,{done:o.map((_,k)=>k)}),{tag:'RECAP',lines:[9],note:'On equal front values, take the left one first to keep the sort stable.',stats:stat()}));return out;
}

export function radixFrames(input=[170,45,75,90,802,24,2,66]){
 let a=[...input],moves=0,inspections=0; const digits=String(Math.max(...a)).length; const stat=(pass)=>({'Digit pass':`${pass} / ${digits}`,'Digit inspections':inspections,Moves:moves,'Key comparisons':0});
 const out=[frame('Let a digit choose the destination',"Radix Sort groups these nonnegative integers by decimal digits rather than comparing whole values. Begin with the ones digit, then work toward more significant digits. Use ten buckets, numbered 0 through 9. Treat a missing leading digit as zero, and keep values in arrival order within every bucket.",arr(a),{tag:'IDEA',lines:[1,2],note:'Missing leading digits count as zero. Each bucket preserves arrival order.',stats:stat(0)})];
 for(let d=0;d<digits;d++){const place=10**d,buckets=Array.from({length:10},()=>[]);for(const v of a){buckets[Math.floor(v/place)%10].push(v);inspections++;moves++;}
  out.push(frame(`Distribute by ${['ones','tens','hundreds'][d]||place}`,`Inspect the digit at place ${place} in every value and send it to the bucket with that number. Read values in their current left-to-right order. When several values share a bucket, append them in that same order. This stable distribution preserves the ordering established by earlier, less significant digit passes.`,{kind:'radix',values:a,buckets,place},{tag:'DISTRIBUTE',lines:[4,5,6,7],stats:stat(d+1)}));
  a=buckets.flat();moves+=a.length;out.push(frame(`Collect pass ${d+1}`,`Join the buckets in order from 0 through 9, preserving the sequence inside each bucket. The result is sorted by its last ${d+1} digit${d?'s':''}. ${d===digits-1?'All relevant digit positions have now been processed, so the complete integers are in ascending order.':'The row may still look unsorted as whole numbers; a more significant digit will decide their order in a later pass.'}`,arr(a,{digit:place,done:d===digits-1?a.map((_,i)=>i):[]}),{tag:'COLLECT',lines:[8,9],stats:stat(d+1)}));
 }
 out.push(frame('Order built digit by digit',"Each stable digit pass refines the order established so far. After the most significant digit has been processed, that order applies to the whole number. With n values, d digit positions, and b buckets, the work is O(d(n + b)); the buckets need O(n + b) extra space. Here b is 10, and key comparisons stay at zero.",arr(a,{done:a.map((_,i)=>i)}),{tag:'RECAP',lines:[9],note:'This lesson uses base 10 and nonnegative integers. Radix Sort is not a comparison sort.',stats:stat(digits)}));return out;
}

export function linearFrames(target=3,input=base){
 const a=[...input];let count=0,found=-1;const stat=i=>({Target:target,'Current index':i<0?'—':i,Comparisons:count,Result:found<0?'Searching':`Index ${found}`});
 const out=[frame('A target in an unordered row',`Search for ${target} by checking the row from left to right. The values have no required sorted order, so a value in one cell tells us nothing about the cells that follow. Start at index 0, compare each stored value with the target, and stop when a match is found or the row ends.`,arr(a,{target}),{tag:'PROBLEM',lines:[1],stats:stat(-1)})];
 for(let i=0;i<a.length;i++){count++;if(a[i]===target)found=i;out.push(frame(found>=0?'The target is here':`Check index ${i}`,`At index ${i}, the stored value is ${a[i]}. Compare it with the target ${target}: they ${found>=0?'match':'are different'}. ${found>=0?'Return this index and stop; later cells do not need to be checked. Since the scan began at the left, this is the first occurrence.':'This cell can be ruled out, but the target may still appear later. Continue to the next index without changing the array.'} The comparison count is now ${count}.`,arr(a,{target,active:[i],done:found>=0?[i]:[],dimBefore:i}),{tag:found>=0?'FOUND':'COMPARE',lines:found>=0?[4,5]:[2,3],stats:stat(i)}));if(found>=0)break;}
 out.push(frame(found>=0?'Stop as soon as you find it':'Every cell has been checked',found>=0?`The first occurrence of ${target} is at index ${found}, found after ${count} comparisons. Linear Search stops as soon as equality is established. A target at the first cell gives O(1) best-case time; a target near the end can require O(n) checks. Only the current index and target need extra storage.`:`The target ${target} is absent. All ${a.length} values were checked, and none matched, so returning not_found is now justified. In an unordered row there was no safe way to skip an unchecked cell. An unsuccessful search examines every element, giving O(n) time and O(1) auxiliary space.`,arr(a,{target,done:found>=0?[found]:[],dimBefore:found<0?a.length:0}),{tag:'RECAP',lines:found>=0?[5]:[6],note:'Change the target below the diagram to explore a different search.',stats:{...stat(found),Result:found<0?'Not found':`Index ${found}`}}));return out;
}

export function binaryFrames(target=10,input=[2,4,6,8,10,12,14]){
 const a=[...input];if(a.some((v,i)=>i&&a[i-1]>v))throw new Error('Binary Search requires sorted input.');let lo=0,hi=a.length-1,count=0,found=-1;
 const stat=(mid='—')=>({Target:target,Left:lo,Middle:mid,Right:hi,Comparisons:count});const scene=(extra={})=>arr(a,{target,range:[lo,hi],...extra});
 const out=[frame('Sorted order is the advantage',`Find ${target} in this ascending sequence by keeping a range of possible indices. Sorted order makes it safe to discard a whole side after inspecting the middle: values to its left cannot be larger, and values to its right cannot be smaller. Begin with the entire row as the candidate range.`,scene(),{tag:'PRECONDITION',lines:[1,2],note:'The sorted input is shown explicitly. Indices always refer to this row.',stats:stat()})];
 while(lo<=hi){const mid=Math.floor((lo+hi)/2);count++;out.push(frame('Inspect the middle',`The current candidate range runs from index ${lo} through ${hi}. Calculate its middle as floor((${lo} + ${hi}) / 2) = ${mid}, then compare the value ${a[mid]} with ${target}. Equality finishes the search. Otherwise, the comparison identifies which half can still contain the target. This inspection adds one to the comparison count.`,scene({active:[mid],mid}),{tag:'COMPARE',lines:[3,4,5],stats:stat(mid)}));
  if(a[mid]===target){found=mid;break;}const smaller=a[mid]<target;if(smaller)lo=mid+1;else hi=mid-1;
  out.push(frame(smaller?'Keep the right half':'Keep the left half',`The middle value ${a[mid]} is ${smaller?'smaller':'larger'} than ${target}. ${smaller?'Every value at or before that middle index is too small, so move the left boundary to the following cell.':'Every value at or after that middle index is too large, so move the right boundary to the preceding cell.'} The new candidate range is ${lo} through ${hi}. Discarding these cells does not remove a possible match.`,scene(),{tag:'NARROW THE RANGE',lines:smaller?[6]:[7],stats:stat()}));
 }
 out.push(frame(found>=0?'Found by narrowing the range':'An empty range means no match',found>=0?`The middle value matches ${target} at index ${found}, so return that index after ${count} comparisons. Each unsuccessful comparison removed about half the candidate range, which gives O(log n) worst-case time. This iterative version uses O(1) extra space. The search returns a matching position; with duplicates, it does not specifically seek the first occurrence.`:`The boundaries have crossed: left is ${lo} and right is ${hi}. That leaves no candidate indices, so ${target} is not in this sorted row. Return not_found rather than examining a cell outside the range. Halving the remaining candidates on each comparison gives O(log n) worst-case time with O(1) auxiliary space.`,scene({done:found>=0?[found]:[],active:[]}),{tag:'RECAP',lines:found>=0?[5]:[8],stats:{...stat(found>=0?found:'—'),Result:found>=0?`Index ${found}`:'Not found'}}));return out;
}

function arrayFrames(){const a=[4,8,2,9,5],stat=(size,op,cost)=>({Size:size,Capacity:7,Operation:op,Cost:cost});return[
 frame('A row of indexed cells',"An array stores values in indexed cells. This example has seven allocated cells, of which five hold elements; the other two provide spare capacity. Indices start at 0, so the five values occupy positions 0 through 4. Knowing a position lets us access a cell directly, while inserting or removing can require moving later values.",arr([...a,null,null]),{lines:[1],note:'An index identifies a position, not the value stored there.',stats:stat(5,'Store values','—')}),
 frame('Jump to the cell',"Read a[2], the value at zero-based index 2. This is the third occupied cell, and it contains 2. An array can calculate a cell location from its index, so it does not need to inspect the first two values. Direct indexed access takes O(1) time regardless of how many elements come before it.",arr([...a,null,null],{active:[2],pointer:2}),{tag:'ACCESS',lines:[1,2],stats:stat(5,'Read index 2','O(1)')}),
 frame('Make a gap to insert',"Insert 6 at index 1 while keeping the existing values in order. Make room by shifting indices 1 through 4 one position right, starting from the rightmost value so none is overwritten. Then write 6 into the gap. The array now holds six elements; four shifts were needed even though the destination index was known.",arr([4,6,8,2,9,5,null],{active:[1],done:[2,3,4,5]}),{tag:'INSERT',lines:[3,4,5,6],note:'Four existing values move. A middle insertion can take O(n) work.',stats:stat(6,'Insert at index 1','O(n)')}),
 frame('Close the gap after removal',"The value at index 3 is now 2. Remove it, then shift 9 and 5 one cell left to close the gap. Reduce the size from six to five; capacity remains seven. This keeps the occupied portion contiguous. Removing near the beginning can shift almost every later element, so array removal can take O(n) time.",arr([4,6,8,9,5,null,null],{active:[3,4]}),{tag:'REMOVE',lines:[7,8,9],stats:stat(5,'Remove index 3','O(n)')}),
 frame('An empty final cell makes append easy',"Append 7 after the five existing elements, at index 5. Because that cell is already allocated and empty, no earlier value needs to move. Increase size to six while keeping capacity at seven. Appending with spare capacity is O(1); inserting at an earlier position would still require shifting the suffix.",arr([4,6,8,9,5,7,null],{active:[5]}),{tag:'APPEND',lines:[10,11],stats:stat(6,'Append 7','O(1)')}),
 frame('Capacity is a boundary',"Append 3 into the final free cell, bringing size and capacity both to seven. Indexed access is still fast, but this fixed buffer has no allocated position for another element. A dynamic array handles that limit by replacing its buffer with a larger one, which the next lesson demonstrates. Middle insertion and removal can still require O(n) shifts.",arr([4,6,8,9,5,7,3],{done:[0,1,2,3,4,5,6]}),{tag:'RECAP',lines:[11],note:'Direct indexing is O(1). Middle insertion and removal can require O(n) shifts.',stats:stat(7,'Buffer full','Resize needed')})];}

function dynamicFrames(){const old=[4,8,2,9],newBuffer=[...old,null,null,null,null],scene=(rows)=>({kind:'merge',rows});return[
 frame('Count the values and the available cells','The row contains three values: 4, 8, and 2. Its size is 3, but its capacity is 4 because one allocated cell is still empty. A dynamic array keeps track of both numbers so it knows whether an append can use the current buffer or needs more storage.',arr([4,8,2,null]),{lines:[1],note:'The empty cell is reserved space. It does not count as an element of the array.',stats:{Size:3,Capacity:4,Copies:0}}),
 frame('Use the space already reserved','To append 9, write it at index 3, the first position after the existing values. Then increase size from 3 to 4. Capacity stays at 4, and the earlier values stay where they are. With no copying or shifting, this append takes O(1) time.',arr(old,{active:[3]}),{tag:'APPEND',lines:[8,9],stats:{Size:4,Capacity:4,Copies:0}}),
 frame('A full buffer cannot accept another value','Now try to append 7. Size and capacity are both 4, so every allocated cell is occupied. Index 4 would be outside this buffer. A program cannot assume that the memory beside it is free; in this demonstration, it must arrange a larger allocation before storing the pending value.',arr(old,{pending:7}),{tag:'FULL',lines:[2],note:'The append is waiting for space. The value 7 has not been added, so size is still 4.',stats:{Size:4,Capacity:4,'Pending value':7}}),
 frame('Reserve room for several future appends','Create a separate buffer with capacity 8, twice the current capacity. Its cells are empty for now; allocating storage does not add elements. Reserving several spare cells means that, after the values are transferred, future appends can reuse that space instead of triggering another resize immediately.',scene([{label:'Old buffer · capacity 4',values:old},{label:'New allocation · capacity 8',values:Array(8).fill(null)}]),{tag:'ALLOCATE',lines:[3],note:'Growing by just one cell would require another resize as soon as the next value arrives. Actual growth factors vary by implementation.',stats:{Size:4,'New capacity':8,Copies:0}}),
 frame('Transfer the values without changing their order','Read indices 0 through 3 from the old buffer and copy each value to the matching index in the new buffer. The sequence remains [4, 8, 2, 9], with four spare cells after it. Copying four existing values takes four moves; copying n values is O(n) work.',scene([{label:'Old buffer',values:old,dimBefore:4},{label:'New buffer',values:newBuffer,done:[0,1,2,3]}]),{tag:'COPY',lines:[4,5],note:'The resize cost belongs to the append that caused it. Spare capacity makes later appends cheaper, but does not make this copying step constant-time.',stats:{Size:4,'New capacity':8,Copies:4}}),
 frame('Finish the append in the new buffer','Update the array to use the new buffer and record its capacity as 8. The old storage can now be released. Write the waiting value 7 at index 4, then increase size to 5. The array holds the same first four values followed by 7, with three cells available for later appends.',arr([4,8,2,9,7,null,null,null],{active:[4]}),{tag:'APPEND',lines:[6,7,8,9],stats:{Size:5,Capacity:8,Copies:4}}),
 frame('Spread the resize cost over many appends','The next three appends fit in the remaining cells without copying. Once capacity 8 fills, doubling to 16 makes even more room. Across a long sequence, these occasional copies add up to O(n) work for n appends, giving O(1) amortized time per append. One append that resizes still costs O(n).',arr([4,8,2,9,7,null,null,null],{done:[0,1,2,3,4]}),{tag:'RECAP',lines:[2,8],note:'Amortized cost measures the total work across a sequence of operations. Python lists, Java ArrayLists, and C++ vectors use this kind of growing storage.',stats:{Size:5,Capacity:8,'Append worst case':'O(n)','Append amortized':'O(1)'}})];}

export function windowFrames(values=[2,1,5,1,3,2],k=3){if(!Number.isInteger(k)||k<1||k>values.length)throw new Error('Invalid window width.');let sum=values.slice(0,k).reduce((s,v)=>s+v,0),best=sum,bestStart=0;const sums=[sum],scene=(l,extra={})=>arr(values,{window:[l,l+k-1],...extra}),stat=l=>({Width:k,'Window start':l,'Current sum':sum,'Best sum':best});const out=[frame('Which consecutive group has the largest sum?',`Find the largest sum of exactly ${k} consecutive values. A window marks one candidate group; moving it one position right replaces just one outgoing value with one incoming value. Keep a running total so the shared values do not have to be added again. The window width stays fixed throughout this lesson.`,arr(values),{tag:'PROBLEM',lines:[1],stats:{Width:k,'Possible windows':values.length-k+1}}),frame('Total the first window',`Add the first ${k} values to get ${sum}. Store this as the current window sum and the best sum seen so far, with best start index 0. Every later window must be compared with this result. Using a real window as the initial best also handles arrays whose values are all negative.`,scene(0),{tag:'INITIALIZE',lines:[2,3],stats:stat(0)})];
 for(let l=1;l<=values.length-k;l++){const leave=values[l-1],enter=values[l+k-1];sum=sum-leave+enter;if(sum>best){best=sum;bestStart=l;}sums.push(sum);out.push(frame(l===1?'Reuse the overlap':'Slide and keep the best',`Move the window one position right: subtract the outgoing value ${leave} and add the incoming value ${enter}. The shared values are already included, so the new sum is ${sum}. Compare it with the best seen so far, now ${best}, and save the start position when it improves. Only two arithmetic updates are needed for this move.`,scene(l,{active:[l-1,l+k-1],best:[bestStart,bestStart+k-1]}),{tag:'SLIDE',lines:[4,5,6,7],stats:stat(l)}));}
 out.push(frame('One scan, constant extra storage',`The candidate sums are ${sums.join(', ')}. The largest is ${best}, for the window beginning at index ${bestStart}. Computing the first sum and sliding across the row takes O(n) total time; each later candidate reuses the previous total. The algorithm needs O(1) auxiliary space for the running sum, best sum, and indices.`,scene(bestStart,{done:Array.from({length:k},(_,i)=>bestStart+i)}),{tag:'RECAP',lines:[8],note:'This lesson covers a fixed-size window. Variable-size window problems need different movement rules.',stats:{'Maximum sum':best,'Start index':bestStart,Time:'O(n)','Extra space':'O(1)'}}));return out;}

export function prefixTable(pattern){const lps=Array(pattern.length).fill(0);let len=0,i=1;while(i<pattern.length){if(pattern[i]===pattern[len])lps[i++]=++len;else if(len)len=lps[len-1];else lps[i++]=0;}return lps;}
export function kmpFrames(text='ABABABC',pattern='ABABC'){
 if(!pattern.length)throw new Error('Pattern must not be empty.');const lps=prefixTable(pattern);let i=0,j=0,comparisons=0,found=-1;const scene=(extra={})=>({kind:'kmp',text,pattern,lps,i,j,...extra}),stat=()=>({'Text index i':i,'Pattern index j':j,Comparisons:comparisons});
 const out=[frame('Reuse what already matched',"Find a complete occurrence of the pattern in the text. A simple search may repeat comparisons after a partial match fails. KMP uses repeated structure inside the pattern to keep part of that match. It prepares a prefix table first, then moves through the text without ever moving its text pointer backward.",scene({hideLps:true}),{tag:'PROBLEM',lines:[1],note:'Here, n is text length and m is pattern length.',stats:stat()}),frame('A prefix table remembers useful overlap',`For pattern ${pattern}, the LPS table is [${lps.join(', ')}]. At each pattern position, it records the longest proper prefix that also ends the portion considered so far. On a mismatch, that overlap tells us how many matched characters can still be useful. The table depends only on the pattern and takes O(m) time to build.`,scene(),{tag:'PREPROCESS',lines:[2],note:'A proper prefix is shorter than the whole string being considered.',stats:{'Pattern length':pattern.length,'LPS table':lps.join(' ')}})];
 while(i<text.length){comparisons++;if(text[i]===pattern[j]){const oldI=i,oldJ=j;i++;j++;out.push(frame('Matching characters extend the prefix',`text[${oldI}] and pattern[${oldJ}] both contain ${text[oldI]}, so this comparison extends the current match. Advance the text pointer and pattern pointer by one. We have now matched ${j} consecutive pattern characters. ${j===pattern.length?'The pattern pointer has reached its length, so a complete occurrence has been found.':'The next comparison will test whether the following characters extend that same occurrence.'}`,scene({compare:[oldI,oldJ]}),{tag:'MATCH',lines:[5,6],stats:stat()}));if(j===pattern.length){found=i-j;break;}}
 else if(j>0){const prev=j;j=lps[j-1];out.push(frame('Fall back in the pattern only',`A mismatch occurred after ${prev} pattern characters matched. Use LPS[${prev-1}] = ${j} to retain the longest overlap that could begin another match. Set the pattern pointer to ${j}, but keep the text pointer at ${i}. The current text character is still unconsumed and must be compared against this shorter candidate.`,scene({fallback:true}),{tag:'FALLBACK',lines:[8],note:'The text pointer does not rewind. The next comparison uses this same text position.',stats:stat()}));}
 else {const old=i;i++;out.push(frame('No prefix to keep',`text[${old}] differs from the first pattern character. The pattern pointer is already 0, so there is no shorter matched prefix to reuse. Advance the text pointer to ${i} and try starting a match there. This discards only the failed starting position; it does not skip over any possible occurrence of the pattern.`,scene(),{tag:'ADVANCE',lines:[9],stats:stat()}));}}
 out.push(frame(found>=0?'The whole pattern matches':'No complete match',found>=0?`All ${pattern.length} pattern characters have matched. The text pointer is now ${i}, just after the occurrence, so its start is i − m = ${i} − ${pattern.length} = ${found}. Return that index. Prefix-table construction and the search take O(n + m) total time, using O(m) auxiliary space for the table.`:`The text has ended before a full occurrence was found, so return not_found. Partial matches were checked using the prefix table, and no possible starting position was lost during a fallback. Preparing the pattern and scanning the text take O(n + m) total time, with O(m) auxiliary storage for the LPS table.`,scene({found}),{tag:'RECAP',lines:found>=0?[7]:[10],stats:{...stat(),Result:found<0?'Not found':`Index ${found}`}}));return out;
}

function matrixFrames(){const grid=[[1,2,3,4],[5,6,7,8],[9,10,11,12]],scene=(extra={})=>({kind:'matrix',grid,...extra});return[
 frame('Rows meet columns',"A two-dimensional array identifies each cell with a row and a column. This grid has three rows and four columns, for twelve values in total. Both coordinates start at 0: valid rows are 0 through 2, and valid columns are 0 through 3. The first coordinate selects a row, and the second selects a cell within it.",scene(),{lines:[1],stats:{Rows:3,Columns:4,Cells:12}}),
 frame('Two indices, one cell',"Read grid[1][2]. Row index 1 selects the second row, and column index 2 selects its third cell, which holds 7. These are positions, not the value being searched for. With valid coordinates, indexed access takes O(1) time; there is no need to scan the cells that appear before this one.",scene({selected:[1,2]}),{tag:'ACCESS',lines:[1,2],stats:{Row:1,Column:2,Value:7}}),
 frame('A row-major memory model',"In a contiguous row-major layout, rows are placed one after another. To reach [1][2], skip one complete row of four cells, then move two cells into the next row: 1 × 4 + 2 = 6. This is a zero-based flat index. The general formula is row × number_of_columns + column.",scene({selected:[1,2],flat:true}),{tag:'MEMORY',lines:[2],note:'This is a contiguous row-major model. Nested arrays in some languages use separate row allocations.',stats:{'Flat index':6,'Index formula':'r × 4 + c'}}),
 frame('Walk in storage order',"Traverse the grid with an outer loop over rows and an inner loop over columns. Finish row 0 before continuing to row 1, so the highlighted first four values are visited consecutively. In row-major storage this follows memory order. Visiting every cell once takes O(rows × columns) time, even though the code contains two loops.",scene({visited:[0,1,2,3],selected:[0,3]}),{tag:'TRAVERSE',lines:[4,5,6],stats:{'Visited cells':4,'Full scan':'O(rows × columns)'}}),
 frame('Check boundaries for neighbours',"For cell [1][2], try one step up, down, left, and right: [0][2], [2][2], [1][1], and [1][3]. All four are valid here. Near an edge or corner, some candidates leave the grid. Check each coordinate against the row and column limits before accessing the cell; diagonal neighbours are not included in this rule.",scene({selected:[1,2],neighbours:[[0,2],[2,2],[1,1],[1,3]]}),{tag:'RECAP',lines:[8,9,10],stats:{Cell:'[1][2]',Neighbours:4,'Indexed access':'O(1)'}})];}

export const balancedTree=[{id:'8',v:8,left:'4',right:'12'},{id:'4',v:4,left:'2',right:'6'},{id:'12',v:12,left:'10',right:'14'},{id:'2',v:2},{id:'6',v:6},{id:'10',v:10},{id:'14',v:14}];
export function traversal(nodes,root,mode){const map=new Map(nodes.map(n=>[n.id,n])),out=[];if(!root||!map.has(root))return out;if(mode==='level'){const q=[root];while(q.length){const n=map.get(q.shift());if(!n)continue;out.push(n.v);if(n.left)q.push(n.left);if(n.right)q.push(n.right);}return out;}function walk(id){const n=map.get(id);if(!n)return;if(mode==='pre')out.push(n.v);walk(n.left);if(mode==='in')out.push(n.v);walk(n.right);if(mode==='post')out.push(n.v);}walk(root);return out;}
export function deleteBST(nodes,root,key){const copy=clone(nodes),map=new Map(copy.map(n=>[n.id,n]));function del(id,k){const n=map.get(id);if(!n)return null;if(k<n.v)n.left=del(n.left,k);else if(k>n.v)n.right=del(n.right,k);else{if(!n.left||!n.right){map.delete(n.id);return n.left||n.right||null;}let next=map.get(n.right);while(next.left)next=map.get(next.left);n.v=next.v;n.right=del(n.right,next.v);}return n.id;}const newRoot=del(root,key);return {nodes:[...map.values()],root:newRoot};}
const tree=(extra={})=>({kind:'tree',nodes:balancedTree,root:'8',active:[],...extra});
function binaryTreeFrames(){const letters=balancedTree.map((n,i)=>({...n,v:'ABCDEFG'[i]})),small=letters.slice(0,3).map(n=>({...n,left:n.id==='8'?'4':null,right:n.id==='8'?'12':null})),scene=(extra={})=>tree({nodes:letters,...extra});return[
 frame('One root, at most two children',"Each binary-tree node stores a value and has up to two child links, called left and right. The top node A is the root and has no parent. Here its children are B and C, both leaves for now. A child link may be empty; being a binary tree does not require every node to have two children.",scene({nodes:small,active:['8']}),{lines:[1,2,3,4],note:'Binary describes the number of child links, not the values stored in the nodes.',stats:{Nodes:3,Leaves:2,'Height in edges':1}}),
 frame('Branching creates smaller trees',"Add children beneath B and C to build a larger tree. Each child can itself be the root of a smaller tree, following the same rule of at most two child links. The bottom nodes D, E, F, and G have no children, so they are leaves. This example now has seven nodes across three levels.",scene({active:['2','6','10','14']}),{lines:[3,4],stats:{Nodes:7,Leaves:4,'Height in edges':2}}),
 frame('Depth goes down; height looks below',"Count edges to measure depth and height. A has depth 0 because it is the root; D has depth 2 because the path A → B → D uses two edges. Height measures the longest downward path to a leaf. The whole tree has height 2, while each leaf has height 0 under this convention.",scene({active:['8','4','2'],path:['8','4','2']}),{tag:'MEASURE',lines:[6,7,8],stats:{'Depth of D':2,'Height of A':2,'Height of a leaf':0}}),
 frame('A subtree is a tree too',"Focus on B together with its descendants D and E. They form a subtree with B as its root, three nodes, and height 1. The link from A is outside this smaller view. Recursive tree algorithms use this structure: solve the problem for a node by applying the same procedure to its left and right subtrees.",scene({active:['4','2','6'],path:['4','2','6']}),{tag:'RECURSION',lines:[8],stats:{'Subtree root':'B','Subtree nodes':3,'Subtree height':1}}),
 frame('How many nodes can fit?',"Each level can have at most twice as many nodes as the previous one, because every node has at most two children. Depth d therefore holds at most 2ᵈ nodes. Adding all levels through height h gives at most 2ʰ⁺¹ − 1 nodes. At height 2, this example reaches that maximum: 1 + 2 + 4 = 7.",scene({active:['2','6','10','14']}),{tag:'CAPACITY',lines:[8],stats:{Height:2,'Maximum nodes':7,'Actual nodes':7}}),
 frame('Shape does not imply ordering',"The four-node chain is still a binary tree: every node has at most two children. Its height is 3 because the only root-to-leaf path contains three edges. Binary trees do not automatically keep their branches balanced or their values sorted. Shape matters because an algorithm following a branch may have to visit a long chain.",scene({nodes:[{id:'a',v:'A',right:'b'},{id:'b',v:'B',right:'c'},{id:'c',v:'C',right:'d'},{id:'d',v:'D'}],root:'a'}),{tag:'RECAP',lines:[3,4,8],stats:{Nodes:4,Leaves:1,'Height in edges':3}})];}

function traversalFrames(mode='pre'){
 const names={pre:'Preorder',in:'Inorder',post:'Postorder',level:'Level-order'},lines={pre:[1,2],in:[3,4],post:[5,6],level:[7,8,9,10,11]},rules={pre:'Visit the node, then its left subtree, then its right subtree.',in:'Visit the left subtree, then the node, then the right subtree.',post:'Visit both subtrees before visiting the node itself.',level:'Use a queue to visit nodes one level at a time.'};const order=traversal(balancedTree,'8',mode),out=[frame('Choose an order for visiting',"A traversal records every node value in a chosen order. The tree stays the same; what changes is when a node is recorded relative to its children. Depth-first methods finish subtrees recursively, while level-order uses a queue to work across each level. Select a mode below the diagram and follow its output one node at a time.",tree({output:[],order:mode}),{tag:'PROBLEM',lines:lines[mode],note:'Choose a traversal below the diagram. Each mode has its own complete step sequence.',stats:{Traversal:names[mode],Visited:'0 / 7'}})];
 order.forEach((v,i)=>out.push(frame(`${names[mode]}: visit ${v}`,`${rules[mode]} Record ${v}, bringing the output to ${i+1} of seven values. ${mode==='pre'?'Recording a node before its descendants makes it appear first within its own subtree.':mode==='in'?'The left subtree has been visited before this node; its right subtree comes afterward. In this search tree, that produces increasing keys.':mode==='post'?'Both subtrees of this node have been processed before its value is recorded. This places descendants before their parent.':'The queue processes waiting nodes before newly discovered children, so visits move through the tree in nondecreasing depth.'}`,tree({active:[String(v)],done:order.slice(0,i+1).map(String),output:order.slice(0,i+1),order:mode}),{tag:'VISIT',lines:lines[mode],stats:{Traversal:names[mode],Visited:`${i+1} / 7`,'Current node':v}})));
 out.push(frame('Every node, exactly once',`The ${names[mode].toLowerCase()} output is ${order.join(', ')}. Every node appears exactly once, giving O(n) traversal time. ${mode==='level'?'The queue stores nodes waiting to be visited and can grow with the widest level, so auxiliary space is O(w).':'Recursive calls remember the active path through the tree, using O(h) stack space. A chain can make that height as large as n − 1.'} Changing traversal order changes the sequence, not the values in the tree.`,tree({done:order.map(String),output:order,order:mode}),{tag:'RECAP',lines:lines[mode],note:mode==='in'?'This example is a BST, so inorder is sorted. Inorder of an arbitrary binary tree need not be sorted.':'h is tree height; w is the largest level width.',stats:{Traversal:names[mode],Time:'O(n)','Auxiliary space':mode==='level'?'O(w)':'O(h)'}}));return out;
}

function bstFrames(){const inserted=[...clone(balancedTree),{id:'5',v:5}],six=inserted.find(n=>n.id==='6');six.left='5';return[
 frame('An ordering rule at every node',"A binary search tree adds an ordering rule to the binary-tree structure. At every node, all keys anywhere in its left subtree are smaller, and all keys in its right subtree are larger. This example uses distinct keys. Because the rule applies to whole subtrees, a comparison can eliminate an entire branch during search.",tree({active:['8']}),{lines:[1],stats:{Nodes:7,Height:2,'Search key':10}}),
 frame('Search chooses one branch',"Search for 10 by starting at root 8. Since 10 is larger, the ordering rule places any possible match in the right subtree, rooted at 12. The left subtree contains only keys smaller than 8 and can be skipped completely. This is one node comparison; the next step continues from the selected child.",tree({active:['8'],path:['8','12']}),{tag:'SEARCH',lines:[3,4,5],stats:{Comparisons:1,'Next node':12}}),
 frame('One more decision finds the key',"At node 12, the target 10 is smaller, so follow the left link. That leads to node 10, where equality finishes the search. The path 8 → 12 → 10 used three node comparisons. Each earlier comparison selected a branch that could contain the target and safely ruled out the other subtree.",tree({active:['10'],path:['8','12','10']}),{tag:'FOUND',lines:[3,4],stats:{Comparisons:3,Result:'Found 10'}}),
 frame('A miss ends at an empty link',"To search for 11, follow 8 → 12 → 10. At 10, the target is larger, so try the right child. That link is empty. Since the ordering rule left only this location as a possibility, the search can report that 11 is absent without checking any of the branches it already excluded.",tree({active:['10'],path:['8','12','10'],pending:11}),{tag:'NOT FOUND',lines:[2],stats:{'Search key':11,Comparisons:3,Result:'Not found'}}),
 frame('Insertion follows the same comparisons',"Insert 5 using the same comparisons as a search: move left from 8, right from 4, then left from 6. The empty link there becomes a new leaf holding 5. Its position satisfies every earlier decision, so the ordering rule remains true for the whole tree. No existing key needs to be shifted.",tree({nodes:inserted,active:['5'],path:['8','4','6','5']}),{tag:'INSERT',lines:[7,8,9],stats:{'Inserted key':5,Nodes:8,Height:3}}),
 frame('Inorder exposes the sorted order',"An inorder traversal now returns 2, 4, 5, 6, 8, 10, 12, 14. Visiting left subtree, node, then right subtree produces sorted keys because of the search-tree ordering rule. Search and insertion follow one path, costing O(h). A balanced shape gives logarithmic height, but an ordinary BST can become a chain with O(n) operations.",tree({nodes:inserted,done:inserted.map(n=>n.id),output:traversal(inserted,'8','in')}),{tag:'RECAP',lines:[1,7],note:'Balanced shape gives logarithmic height. Ordinary BST insertion does not guarantee balance.',stats:{'Search / insert':'O(h)','Worst case':'O(n)',Nodes:8}})];}

function deletionFrames(){const leaf=deleteBST(balancedTree,'8',2),oneBefore=deleteBST(balancedTree,'8',2),one=deleteBST(oneBefore.nodes,'8',4),result=deleteBST(balancedTree,'8',8),replacement=clone(balancedTree);replacement.find(n=>n.id==='8').v=10;return[
 frame('The number of children determines the case',"Deleting a key must keep every other key reachable and preserve the search-tree ordering rule. The repair depends on whether the target has zero, one, or two children. We will show separate examples for the first two cases, then return to the original seven-node tree and remove root 8, which has two children.",tree({active:['8']}),{tag:'PROBLEM',lines:[1,2],note:'Leaf and one-child examples start from their own preset tree states.',stats:{'Root key':8,Nodes:7,'Deletion cases':3}}),
 frame('Case 1: remove a leaf',"Node 2 is a leaf, so nothing below it needs to be reconnected. Its parent 4 points to it through a left link. Set that link to empty and remove node 2. All remaining subtrees stay where they were, and the ordering rule still holds. The tree now contains six nodes.",tree({...leaf,active:['4']}),{tag:'NO CHILDREN',lines:[3],stats:{'Deleted key':2,'Children of target':0,'Remaining nodes':6}}),
 frame('Case 2: promote the only child',"In this separate example, node 2 is already absent, leaving node 4 with only child 6. Removing 4 must keep 6 reachable. Change root 8’s left link to point directly to 6, bypassing 4. The promoted subtree already fits the same ordering bounds, so this reconnection preserves the BST rule.",tree({...one,active:['6']}),{tag:'ONE CHILD',lines:[4],stats:{'Deleted key':4,'Promoted key':6,'Remaining nodes':5}}),
 frame('Case 3: find the next larger key',"Return to the original tree and delete root 8. It has two children, so simply dropping it would disconnect subtrees. Find its inorder successor, the smallest key larger than 8: enter the right subtree at 12 and follow left to 10. This replacement fits between all keys in the original left and right subtrees once its old occurrence is removed.",tree({active:['8','10'],path:['8','12','10']}),{tag:'TWO CHILDREN',lines:[5,6],stats:{Target:8,Successor:10,Nodes:7}}),
 frame('Replace, then remove the old occurrence',"Copy successor key 10 into the root position. The structure still contains the old node 10 in the right subtree, so deletion is not finished yet. Remove that old occurrence next. A successor has no left child, making this remaining removal a leaf or one-child case; here the old successor is a leaf.",tree({nodes:replacement,active:['8','10']}),{tag:'REPLACE KEY',lines:[7,8],note:'Removing the successor’s old occurrence is essential; copying its key alone would leave a duplicate.',stats:{'New root key':10,'Old successor':'Pending removal',Nodes:7}}),
 frame('The ordering rule survives',"Remove the old successor node, leaving root key 10 and no key 8. Inorder now gives 2, 4, 6, 10, 12, 14: the remaining keys are sorted and each appears once. Finding the target and successor follows tree paths, so deletion takes O(h) time. It can take O(n) in an unbalanced tree.",tree({...result,done:result.nodes.map(n=>n.id),output:traversal(result.nodes,result.root,'in')}),{tag:'RECAP',lines:[8,9],stats:{'Deleted key':8,'Root key':10,'Remaining nodes':6,Cost:'O(h)'}})];}

export function makeLesson(id,options={}){
 const factories={'bubble-sort':()=>bubbleFrames(),'merge-sort':()=>mergeFrames(),'radix-sort':()=>radixFrames(),'linear-search':()=>linearFrames(options.target??3),'binary-search':()=>binaryFrames(options.target??10),'arrays':arrayFrames,'dynamic-arrays':dynamicFrames,'sliding-window':()=>windowFrames(),'kmp':()=>kmpFrames(),'matrices':matrixFrames,'binary-trees':binaryTreeFrames,'tree-traversals':()=>traversalFrames(options.traversal??'pre'),'binary-search-trees':bstFrames,'bst-deletion':deletionFrames};
 if(extraFactories[id])return {...byId[id],steps:extraFactories[id](options)};
 if(advancedFactories[id])return {...byId[id],steps:advancedFactories[id](options)};
 if(!factories[id])throw new Error(`Unknown lesson: ${id}`);return {...byId[id],steps:factories[id]()};
}
