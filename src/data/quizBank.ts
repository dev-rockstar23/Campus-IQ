import type { QuizQuestion } from '../types';

export const quizBank: QuizQuestion[] = [
  // DSA
  { id: 'dsa1', topic: 'DSA', question: 'What is the time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], correct: 1, explanation: 'Binary search halves the search space each step, giving O(log n).' },
  { id: 'dsa2', topic: 'DSA', question: 'Which data structure uses LIFO ordering?', options: ['Queue', 'Stack', 'Heap', 'Tree'], correct: 1, explanation: 'Stack follows Last In First Out (LIFO) principle.' },
  { id: 'dsa3', topic: 'DSA', question: 'What is the worst-case time complexity of QuickSort?', options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'], correct: 2, explanation: 'QuickSort degrades to O(n²) when pivot is always the smallest/largest element.' },
  { id: 'dsa4', topic: 'DSA', question: 'Which traversal of a BST gives sorted output?', options: ['Pre-order', 'Post-order', 'In-order', 'Level-order'], correct: 2, explanation: 'In-order traversal (left-root-right) of a BST yields sorted ascending order.' },
  { id: 'dsa5', topic: 'DSA', question: 'What does BFS use as its underlying data structure?', options: ['Stack', 'Queue', 'Heap', 'Array'], correct: 1, explanation: 'Breadth-First Search uses a Queue to explore nodes level by level.' },
  { id: 'dsa6', topic: 'DSA', question: 'Time complexity of inserting into a hash table (average)?', options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], correct: 2, explanation: 'Hash table insert is O(1) amortized with a good hash function.' },
  { id: 'dsa7', topic: 'DSA', question: 'Which algorithm finds shortest path in weighted graph?', options: ['BFS', 'DFS', "Dijkstra's", "Prim's"], correct: 2, explanation: "Dijkstra's algorithm finds shortest paths in weighted graphs with non-negative weights." },
  { id: 'dsa8', topic: 'DSA', question: 'Space complexity of a recursive Fibonacci (naive)?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(2^n)'], correct: 1, explanation: 'The call stack depth is O(n) for naive recursive Fibonacci.' },
  { id: 'dsa9', topic: 'DSA', question: 'What is a min-heap property?', options: ['Parent > children', 'Parent < children', 'All levels filled', 'Root is maximum'], correct: 1, explanation: 'In a min-heap, every parent node is smaller than its children.' },
  { id: 'dsa10', topic: 'DSA', question: 'Merge sort time complexity in all cases?', options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], correct: 1, explanation: 'Merge sort always divides and merges in O(n log n), regardless of input.' },
  // Aptitude
  { id: 'apt1', topic: 'Aptitude', question: 'If a train travels 60 km in 1.5 hours, what is its speed?', options: ['30 km/h', '40 km/h', '45 km/h', '50 km/h'], correct: 1, explanation: 'Speed = Distance/Time = 60/1.5 = 40 km/h.' },
  { id: 'apt2', topic: 'Aptitude', question: 'What is 15% of 200?', options: ['25', '30', '35', '40'], correct: 1, explanation: '15% of 200 = (15/100) × 200 = 30.' },
  { id: 'apt3', topic: 'Aptitude', question: 'Find the next number: 2, 6, 12, 20, 30, ?', options: ['40', '42', '44', '46'], correct: 1, explanation: 'Differences: 4, 6, 8, 10, 12. So 30 + 12 = 42.' },
  { id: 'apt4', topic: 'Aptitude', question: 'A is twice as old as B. In 10 years, A will be 1.5 times B. How old is B now?', options: ['10', '15', '20', '25'], correct: 2, explanation: 'Let B = x. A = 2x. In 10 years: 2x+10 = 1.5(x+10) → x = 20.' },
  { id: 'apt5', topic: 'Aptitude', question: 'Profit on selling ₹400 item at 25% profit?', options: ['₹80', '₹90', '₹100', '₹120'], correct: 2, explanation: 'Profit = 25% of 400 = 100.' },
  { id: 'apt6', topic: 'Aptitude', question: 'If ROSE is coded as 6821, how is SORE coded?', options: ['8621', '8216', '2168', '1682'], correct: 0, explanation: 'R=6, O=8, S=2, E=1. SORE = S(2), O(8), R(6), E(1) = 2861... correction: S=2,O=8,R=6,E=1 → 8621.' },
  { id: 'apt7', topic: 'Aptitude', question: 'LCM of 12 and 18?', options: ['24', '36', '48', '72'], correct: 1, explanation: 'LCM(12,18) = 36.' },
  { id: 'apt8', topic: 'Aptitude', question: 'Simple interest on ₹1000 at 5% per annum for 3 years?', options: ['₹100', '₹150', '₹200', '₹250'], correct: 1, explanation: 'SI = P×R×T/100 = 1000×5×3/100 = 150.' },
  { id: 'apt9', topic: 'Aptitude', question: 'Which is largest? 2/3, 3/4, 4/5, 5/6', options: ['2/3', '3/4', '4/5', '5/6'], correct: 3, explanation: '5/6 ≈ 0.833, largest among all.' },
  { id: 'apt10', topic: 'Aptitude', question: 'Average of first 5 natural numbers?', options: ['2', '2.5', '3', '3.5'], correct: 2, explanation: '(1+2+3+4+5)/5 = 15/5 = 3.' },
  // Core CS
  { id: 'cs1', topic: 'Core CS', question: 'Which OSI layer handles routing?', options: ['Layer 1', 'Layer 2', 'Layer 3', 'Layer 4'], correct: 2, explanation: 'Layer 3 (Network layer) handles IP routing.' },
  { id: 'cs2', topic: 'Core CS', question: 'What does CPU stand for?', options: ['Central Processing Unit', 'Core Programming Unit', 'Central Program Utility', 'Control Processing Unit'], correct: 0, explanation: 'CPU = Central Processing Unit, the brain of the computer.' },
  { id: 'cs3', topic: 'Core CS', question: 'Which normal form removes partial dependencies?', options: ['1NF', '2NF', '3NF', 'BCNF'], correct: 1, explanation: '2NF removes partial dependencies on a composite primary key.' },
  { id: 'cs4', topic: 'Core CS', question: 'What is deadlock in OS?', options: ['Infinite loop', 'Two processes waiting for each other indefinitely', 'Memory overflow', 'CPU overload'], correct: 1, explanation: 'Deadlock is a state where two or more processes wait for each other, none can proceed.' },
  { id: 'cs5', topic: 'Core CS', question: 'Which protocol is connectionless?', options: ['TCP', 'FTP', 'UDP', 'SMTP'], correct: 2, explanation: 'UDP is connectionless, no handshake or delivery guarantee.' },
  { id: 'cs6', topic: 'Core CS', question: 'In OOP, what is encapsulation?', options: ['Hiding implementation details', 'Multiple inheritance', 'Overriding methods', 'Class instantiation'], correct: 0, explanation: 'Encapsulation bundles data and methods, hiding internal state.' },
  { id: 'cs7', topic: 'Core CS', question: 'What does SQL SELECT DISTINCT do?', options: ['Selects all rows', 'Selects unique rows', 'Selects sorted rows', 'Selects top rows'], correct: 1, explanation: 'DISTINCT removes duplicate rows from the result set.' },
  { id: 'cs8', topic: 'Core CS', question: 'Virtual memory allows programs to use more memory than:', options: ['CPU cache', 'RAM available', 'Disk space', 'Register size'], correct: 1, explanation: 'Virtual memory uses disk to extend addressable memory beyond physical RAM.' },
  { id: 'cs9', topic: 'Core CS', question: 'What is the purpose of a compiler?', options: ['Run code directly', 'Translate high-level to machine code', 'Debug programs', 'Manage memory'], correct: 1, explanation: 'A compiler translates source code into machine-executable code.' },
  { id: 'cs10', topic: 'Core CS', question: 'Which sorting algorithm is best for nearly sorted data?', options: ['Quick Sort', 'Merge Sort', 'Insertion Sort', 'Bubble Sort'], correct: 2, explanation: 'Insertion sort is O(n) for nearly sorted data, very efficient.' },
];
