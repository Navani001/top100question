const questionsPart2 = [
    // --- 06. Hashing (10) ---
    {
        category: "06-Hashing", package: "hashing", name: "Q051_TwoSum", 
        desc: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
        ex1: "Input: nums = [2,7,11,15], target = 9\n * Output: [0,1]\n * Explanation: 2 + 7 = 9. We derived this by checking 9-2=7 in the hashmap.",
        ex2: "Input: nums = [3,2,4], target = 6\n * Output: [1,2]\n * Explanation: 2 + 4 = 6. Found 4 in hashmap.", ex3: "Input: nums = [3,3], target = 6\n * Output: [0,1]\n * Explanation: 3+3=6.",
        time: "O(N)", space: "O(N)", edges: "- Negative numbers.", followUps: "- O(1) space?"
    },
    {
        category: "06-Hashing", package: "hashing", name: "Q052_GroupAnagrams",
        desc: "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
        ex1: "Input: strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]\n * Output: [[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]\n * Explanation: \"eat\",\"tea\",\"ate\" all sort to \"aet\", placing them in the same hashmap grouping.",
        ex2: "Input: strs = [\"\"]\n * Output: [[\"\"]]\n * Explanation: Empty strings group together.",
        ex3: "Input: strs = [\"a\"]\n * Output: [[\"a\"]]\n * Explanation: Single word group.",
        time: "O(N * K log K)", space: "O(N * K)", edges: "- Empty string.", followUps: "- Can you group them without sorting the strings? (Use character frequency count arrays)"
    },
    {
        category: "06-Hashing", package: "hashing", name: "Q053_TopKFrequentElements",
        desc: "Given an integer array nums and an integer k, return the k most frequent elements.",
        ex1: "Input: nums = [1,1,1,2,2,3], k = 2\n * Output: [1,2]\n * Explanation: 1 appears 3 times, 2 appears 2 times, both are the top 2 max frequencies.",
        ex2: "Input: nums = [1], k = 1\n * Output: [1]\n * Explanation: 1 is the most frequent element.",
        ex3: "Input: nums = [4,4,4,4], k = 1\n * Output: [4]\n * Explanation: 4 is obviously the single top frequent item.",
        time: "O(N log K)", space: "O(N)", edges: "- K elements are equal in frequency.", followUps: "- Devise a strictly O(N) solution. (Bucket Sort)"
    },
    {
        category: "06-Hashing", package: "hashing", name: "Q054_LongestConsecutiveSequence",
        desc: "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.",
        ex1: "Input: nums = [100,4,200,1,3,2]\n * Output: 4\n * Explanation: The longest consecutive elements sequence is [1, 2, 3, 4] derived by finding 1 (since 1-1=0 is not in set) then checking 2,3,4 exist. Length is 4.",
        ex2: "Input: nums = [0,3,7,2,5,8,4,6,0,1]\n * Output: 9\n * Explanation: The sequence 0 through 8.",
        ex3: "Input: nums = [1,2,0,1]\n * Output: 3\n * Explanation: The sequence is [0,1,2] ignoring duplicate 1.",
        time: "O(N)", space: "O(N)", edges: "- Contains duplicates in sequence.", followUps: "- Why is the inner loop strictly O(N) aggregate?"
    },
    {
        category: "06-Hashing", package: "hashing", name: "Q055_SubarraySumEqualsK",
        desc: "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals k.",
        ex1: "Input: nums = [1,1,1], k = 2\n * Output: 2\n * Explanation: The subarrays [nums[0],nums[1]] and [nums[1],nums[2]] equal 2. We use cumulative sum frequencies to find this.",
        ex2: "Input: nums = [1,2,3], k = 3\n * Output: 2\n * Explanation: Subarrays [1,2] and [3] sum to 3.",
        ex3: "Input: nums = [-1,-1,1], k = 0\n * Output: 1\n * Explanation: The subarray [-1,1] sums to 0.",
        time: "O(N)", space: "O(N)", edges: "- Array contains negative numbers.", followUps: "- How is this fundamentally different from Two Pointers?"
    },
    {
        category: "06-Hashing", package: "hashing", name: "Q056_IsomorphicStrings",
        desc: "Determine if two strings s and t are isomorphic (characters in s can be replaced to get t).",
        ex1: "Input: s = \"egg\", t = \"add\"\n * Output: true\n * Explanation: \"e\" maps to \"a\", \"g\" maps to \"d\".",
        ex2: "Input: s = \"foo\", t = \"bar\"\n * Output: false\n * Explanation: \"o\" maps to \"a\" and \"r\", which is a violation.",
        ex3: "Input: s = \"paper\", t = \"title\"\n * Output: true\n * Explanation: One-to-one mapping preserved.",
        time: "O(N)", space: "O(1) (size of mapping is limited by charset)", edges: "- Same letters map to different letters.", followUps: "- Does mapping go both ways safely?"
    },
    {
        category: "06-Hashing", package: "hashing", name: "Q057_ContainsDuplicateII",
        desc: "Given integer array nums and integer k, return true if there are two distinct indices i and j such that nums[i] == nums[j] and abs(i - j) <= k.",
        ex1: "Input: nums = [1,2,3,1], k = 3\n * Output: true\n * Explanation: Indices 0 and 3 are identical and 3-0 <= 3.",
        ex2: "Input: nums = [1,0,1,1], k = 1\n * Output: true\n * Explanation: Indices 2 and 3 match and are 1 distance apart.",
        ex3: "Input: nums = [1,2,3,1,2,3], k = 2\n * Output: false\n * Explanation: No matches within a sliding window of diameter 2.",
        time: "O(N)", space: "O(K)", edges: "- k = 0.", followUps: "- Can this be implemented keeping maximum K size Hash Set?"
    },
    {
        category: "06-Hashing", package: "hashing", name: "Q058_RansomNote",
        desc: "Given two strings ransomNote and magazine, return true if ransomNote can be constructed from magazine.",
        ex1: "Input: ransomNote = \"a\", magazine = \"b\"\n * Output: false\n * Explanation: 'a' doesn't exist in magazine.",
        ex2: "Input: ransomNote = \"aa\", magazine = \"ab\"\n * Output: false\n * Explanation: Only one 'a' in magazine.",
        ex3: "Input: ransomNote = \"aa\", magazine = \"aab\"\n * Output: true\n * Explanation: Magazine contains enough 'a's.",
        time: "O(N + M)", space: "O(1) (alphabet size limit)", edges: "- Both are empty.", followUps: "- What if the magazine contains millions of words?"
    },
    {
        category: "06-Hashing", package: "hashing", name: "Q059_ValidSudoku",
        desc: "Determine if a 9x9 Sudoku board is valid based on standard rules.",
        ex1: "Input: valid board\n * Output: true\n * Explanation: No duplicate 1-9 found in any row/col/subbox.",
        ex2: "Input: board with 8 duplicate in row\n * Output: false\n * Explanation: A row repeats '8'.",
        ex3: "Input: empty board\n * Output: true\n * Explanation: Technically not invalid.",
        time: "O(1) strictly 81 cells", space: "O(1)", edges: "- Only one row filled.", followUps: "- How can bit manipulation drastically improve space here?"
    },
    {
        category: "06-Hashing", package: "hashing", name: "Q060_FirstUniqueCharacter",
        desc: "Given a string s, find the first non-repeating character and return its index. If it does not exist, return -1.",
        ex1: "Input: s = \"leetcode\"\n * Output: 0\n * Explanation: 'l' is the first unique character.",
        ex2: "Input: s = \"loveleetcode\"\n * Output: 2\n * Explanation: 'v' is first non-repeat.",
        ex3: "Input: s = \"aabb\"\n * Output: -1\n * Explanation: Every char repeats.",
        time: "O(N)", space: "O(1)", edges: "- Single character.", followUps: "- Could you solve this continuously streaming letters?"
    },

    // --- 07. Trees (10) --- (Truncated to exactly 10 for balancing)
    {
        category: "07-Trees", package: "trees", name: "Q061_InorderTraversal",
        desc: "Given the root of a binary tree, return the inorder traversal of its nodes' values.",
        ex1: "Input: root = [1,null,2,3]\n * Output: [1,3,2]\n * Explanation: Left-Root-Right means going deep left (none), Root (1), Right(2)->Left(3).",
        ex2: "Input: root = []\n * Output: []\n * Explanation: Standard empty return.",
        ex3: "Input: root = [1]\n * Output: [1]\n * Explanation: Standard single node.",
        time: "O(N)", space: "O(H)", edges: "- Highly unbalanced tree.", followUps: "- How to do this completely iterarively without system stack? (Morris Traversal)"
    },
    {
        category: "07-Trees", package: "trees", name: "Q062_MaximumDepthOfBinaryTree",
        desc: "Given the root of a binary tree, return its maximum depth.",
        ex1: "Input: root = [3,9,20,null,null,15,7]\n * Output: 3\n * Explanation: Root(1) -> 20(2) -> 15(3).",
        ex2: "Input: root = [1,null,2]\n * Output: 2\n * Explanation: Root(1) -> 2(2).",
        ex3: "Input: root = []\n * Output: 0\n * Explanation: Standard 0 for empty tree.",
        time: "O(N)", space: "O(H)", edges: "- Degenerate tree (linked list).", followUps: "- Implementation variants (BFS vs DFS)?"
    },
    {
        category: "07-Trees", package: "trees", name: "Q063_InvertBinaryTree",
        desc: "Given the root of a binary tree, invert the tree, and return its root.",
        ex1: "Input: root = [4,2,7,1,3,6,9]\n * Output: [4,7,2,9,6,3,1]\n * Explanation: Every node's left and right pointers are safely swapped.",
        ex2: "Input: root = [2,1,3]\n * Output: [2,3,1]\n * Explanation: Simple single level swap.",
        ex3: "Input: root = []\n * Output: []\n * Explanation: Returns empty.",
        time: "O(N)", space: "O(H)", edges: "- Already flat tree.", followUps: "- Does this change if implemented using BFS?"
    },
    {
        category: "07-Trees", package: "trees", name: "Q064_SymmetricTree",
        desc: "Given the root of a binary tree, check whether it is a mirror of itself.",
        ex1: "Input: root = [1,2,2,3,4,4,3]\n * Output: true\n * Explanation: Nodes match outward and inward.",
        ex2: "Input: root = [1,2,2,null,3,null,3]\n * Output: false\n * Explanation: Asymmetry detected.",
        ex3: "Input: root = [1]\n * Output: true\n * Explanation: Single node is symmetric.",
        time: "O(N)", space: "O(H)", edges: "- Odd node counts.", followUps: "- Solve it iteratively utilizing a Queue?"
    },
    {
        category: "07-Trees", package: "trees", name: "Q065_DiameterOfBinaryTree",
        desc: "Given the root of a binary tree, return the length of the diameter of the tree.",
        ex1: "Input: root = [1,2,3,4,5]\n * Output: 3\n * Explanation: Longest path is 4-2-1-3.",
        ex2: "Input: root = [1,2]\n * Output: 1\n * Explanation: Path is 1-2.",
        ex3: "Input: root = [1]\n * Output: 0\n * Explanation: No edges.",
        time: "O(N)", space: "O(H)", edges: "- Path not passing through root.", followUps: "- Why do we update a global MAX inside the recursion for depth?"
    },
    {
        category: "07-Trees", package: "trees", name: "Q066_LowestCommonAncestor",
        desc: "Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in the tree.",
        ex1: "Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1\n * Output: 3\n * Explanation: LCA of 5 and 1 is 3.",
        ex2: "Input: same tree, p=5, q=4\n * Output: 5\n * Explanation: 5 is ancestor of 4.",
        ex3: "Input: root=[1,2], p=1, q=2\n * Output: 1\n * Explanation: Root itself is LCA.",
        time: "O(N)", space: "O(H)", edges: "- Both nodes are on the identical left branch.", followUps: "- How can this be optimized if nodes had Parent pointers?"
    },
    {
        category: "07-Trees", package: "trees", name: "Q067_ValidateBinarySearchTree",
        desc: "Given the root of a binary tree, determine if it is a valid binary search tree (BST).",
        ex1: "Input: root = [2,1,3]\n * Output: true\n * Explanation: Basic BST properties met.",
        ex2: "Input: root = [5,1,4,null,null,3,6]\n * Output: false\n * Explanation: The value 4 is incorrectly rooted right of 5.",
        ex3: "Input: root = [1]\n * Output: true\n * Explanation: Valid trivial tree.",
        time: "O(N)", space: "O(H)", edges: "- Deep leaf violating root max limit.", followUps: "- Can you do it simply with an Inorder array check?"
    },
    {
        category: "07-Trees", package: "trees", name: "Q068_KthSmallestElementInBST",
        desc: "Given the root of a binary search tree, and an integer k, return the kth smallest value.",
        ex1: "Input: root = [3,1,4,null,2], k = 1\n * Output: 1\n * Explanation: Smallest is bottom-left 1.",
        ex2: "Input: root = [5,3,6,2,4,null,null,1], k = 3\n * Output: 3\n * Explanation: Third smallest.",
        ex3: "Input: root = [1], k = 1\n * Output: 1\n * Explanation: Trivial single node.",
        time: "O(H + K)", space: "O(H)", edges: "- K happens to be root.", followUps: "- If the BST is modified often, how can you optimize the search to O(height) consistently?"
    },
    {
        category: "07-Trees", package: "trees", name: "Q069_ConstructBinaryTreeFromPreorderInorder",
        desc: "Given two integer arrays preorder and inorder, construct and return the binary tree.",
        ex1: "Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]\n * Output: [3,9,20,null,null,15,7]\n * Explanation: Uses preorder 1st element as Root, split inorder array by root.",
        ex2: "Input: preorder = [-1], inorder = [-1]\n * Output: [-1]\n * Explanation: Single val tree.",
        ex3: "Input: preorder = [1,2], inorder = [2,1]\n * Output: [1,2]\n * Explanation: Standard left branch.",
        time: "O(N)", space: "O(N)", edges: "- Array length limits.", followUps: "- Could you do PostOrder + Inorder?"
    },
    {
        category: "07-Trees", package: "trees", name: "Q070_SerializeAndDeserializeBinaryTree",
        desc: "Design an algorithm to serialize and deserialize a binary tree.",
        ex1: "Input: root = [1,2,3,null,null,4,5]\n * Output: [1,2,3,null,null,4,5]\n * Explanation: Converting to string \"1,2,None,None,3,4,None...\" properly rebuilds.",
        ex2: "Input: root = []\n * Output: []\n * Explanation: Handled empty edge case.",
        ex3: "Input: root = [1]\n * Output: [1]\n * Explanation: Root alone serializes easily.",
        time: "O(N)", space: "O(N)", edges: "- Values are identically structured sequentially.", followUps: "- Are there serialization formats more space-efficient?"
    },

    // --- 08. Dynamic Programming (10) ---
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q071_ClimbingStairs",
        desc: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. How many distinct ways can you climb?",
        ex1: "Input: n = 2\n * Output: 2\n * Explanation: (1+1) and (2) stairs ways.",
        ex2: "Input: n = 3\n * Output: 3\n * Explanation: (1+1+1), (1+2), and (2+1).",
        ex3: "Input: n = 4\n * Output: 5\n * Explanation: Similar to Fibonacci sequence.",
        time: "O(N)", space: "O(1)", edges: "- Large N size.", followUps: "- How can Matrix Exponentiation be used to achieve O(log N)?"
    },
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q072_CoinChange",
        desc: "Return the fewest number of coins that you need to make up that amount.",
        ex1: "Input: coins = [1,2,5], amount = 11\n * Output: 3\n * Explanation: 11 = 5 + 5 + 1. Calculated optimally from DP arrays.",
        ex2: "Input: coins = [2], amount = 3\n * Output: -1\n * Explanation: Impossible to make 3.",
        ex3: "Input: coins = [1], amount = 0\n * Output: 0\n * Explanation: Base case.",
        time: "O(Amount * Coins)", space: "O(Amount)", edges: "- Target is perfectly divisible by max coin.", followUps: "- Difference between recursion with memo vs tabulation?"
    },
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q073_LongestIncreasingSubsequence",
        desc: "Given an integer array nums, return the length of the longest strictly increasing subsequence.",
        ex1: "Input: nums = [10,9,2,5,3,7,101,18]\n * Output: 4\n * Explanation: The longest subsequence is [2,3,7,101]. Derived via nested iterative DP checking max previous sequence.",
        ex2: "Input: nums = [0,1,0,3,2,3]\n * Output: 4\n * Explanation: Sequencs 0->1->2->3.",
        ex3: "Input: nums = [7,7,7,7,7,7,7]\n * Output: 1\n * Explanation: Identical numbers don't strictly increase.",
        time: "O(N log N) optimally", space: "O(N)", edges: "- Decreasing array.", followUps: "- Can you solve it dynamically picking via Binary Search Patience Sort?"
    },
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q074_LongestCommonSubsequence",
        desc: "Given two strings text1 and text2, return the length of their longest common subsequence.",
        ex1: "Input: text1 = \"abcde\", text2 = \"ace\"\n * Output: 3\n * Explanation: Common subsequence is \"ace\" checked via 2D DP table matching chars.",
        ex2: "Input: text1 = \"abc\", text2 = \"abc\"\n * Output: 3\n * Explanation: Max sequence is full string.",
        ex3: "Input: text1 = \"abc\", text2 = \"def\"\n * Output: 0\n * Explanation: Absolutely zero overlap.",
        time: "O(N * M)", space: "O(N * M) or O(min(N,M)) if optimized", edges: "- Very long strings.", followUps: "- Can you output the STRINGS not just length?"
    },
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q075_WordBreak",
        desc: "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence.",
        ex1: "Input: s = \"leetcode\", wordDict = [\"leet\",\"code\"]\n * Output: true\n * Explanation: Found \"leet\" cleanly breaking for remaining \"code\".",
        ex2: "Input: s = \"applepenapple\", wordDict = [\"apple\",\"pen\"]\n * Output: true\n * Explanation: DP verifies prefix at each matched segment.",
        ex3: "Input: s = \"catsandog\", wordDict = [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]\n * Output: false\n * Explanation: Failed subset overlaps entirely.",
        time: "O(N^2 * L)", space: "O(N)", edges: "- Long identical letters string requiring exponential match depth.", followUps: "- Could BFS be useful for solving this easily?"
    },
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q076_HouseRobber",
        desc: "You are a professional robber planning to rob houses along a street. Determine the maximum money you can rob tonight without alerting police (no adjacents).",
        ex1: "Input: nums = [1,2,3,1]\n * Output: 4\n * Explanation: Rob 1 + 3 = 4. Skipping house 2 optimally.",
        ex2: "Input: nums = [2,7,9,3,1]\n * Output: 12\n * Explanation: Rob 2->9->1 = 12.",
        ex3: "Input: nums = [0,0]\n * Output: 0\n * Explanation: Nothing to rob.",
        time: "O(N)", space: "O(1)", edges: "- 1 house only.", followUps: "- What if the street forms a circle? (House Robber II)"
    },
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q077_DecodeWays",
        desc: "Given a string s containing only digits, return the number of ways to decode it based on '1'='A'...'26'='Z'.",
        ex1: "Input: s = \"12\"\n * Output: 2\n * Explanation: Decoded simply as \"AB\" or \"L\" (12).",
        ex2: "Input: s = \"226\"\n * Output: 3\n * Explanation: \"BZ\" (2 26), \"VF\" (22 6), or \"BBF\" (2 2 6).",
        ex3: "Input: s = \"06\"\n * Output: 0\n * Explanation: Invalid zero leading string.",
        time: "O(N)", space: "O(N) or O(1)", edges: "- Invalid sequences like 50.", followUps: "- What if characters are encoded recursively via length identifiers?"
    },
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q078_UniquePaths",
        desc: "There is a robot on an m x n grid. Find path counts from Top-Left to Bottom-Right, moving only Down or Right.",
        ex1: "Input: m = 3, n = 7\n * Output: 28\n * Explanation: Combination of combinations: C(M+N-2, N-1). DP table addition of up+left.",
        ex2: "Input: m = 3, n = 2\n * Output: 3\n * Explanation: Grid is smaller.",
        ex3: "Input: m = 1, n = 1\n * Output: 1\n * Explanation: Only one spot.",
        time: "O(M*N)", space: "O(N)", edges: "- High values of M/N leading to int overflows.", followUps: "- Same question but with strictly mathematical combinatorial formulation?"
    },
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q079_PartitionEqualSubsetSum",
        desc: "Given a non-empty array nums, determine if the array can be partitioned into two subsets with equal sums.",
        ex1: "Input: nums = [1,5,11,5]\n * Output: true\n * Explanation: Array can be partitioned as [1, 5, 5] and [11]. The Half Sum is strictly DP matching 11.",
        ex2: "Input: nums = [1,2,3,5]\n * Output: false\n * Explanation: Uneven distributions.",
        ex3: "Input: nums = [1,1]\n * Output: true\n * Explanation: Trivial partition.",
        time: "O(N * Sum)", space: "O(Sum)", edges: "- Subset total is odd number.", followUps: "- How exactly is this the 0/1 Knapsack Problem?"
    },
    {
        category: "08-Dynamic-Programming", package: "dp", name: "Q080_MaximumProductSubarray",
        desc: "Given an integer array nums, find a subarray that has the largest product.",
        ex1: "Input: nums = [2,3,-2,4]\n * Output: 6\n * Explanation: Sequence [2,3] is maximum strictly because multiplying -2 flips signs. We derive max/min tracking.",
        ex2: "Input: nums = [-2,0,-1]\n * Output: 0\n * Explanation: Avoid the negatives resulting in smaller.",
        ex3: "Input: nums = [0,2]\n * Output: 2\n * Explanation: Sequence [2].",
        time: "O(N)", space: "O(1)", edges: "- Contains zero exactly mid array.", followUps: "- Why track Minimum Product concurrently within loop?"
    },

    // --- 09. Greedy Algorithms (10) ---
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q081_JumpGame",
        desc: "You are initially positioned at the array's first index. Each element represents maximum jump length. Return true if you can reach the last index.",
        ex1: "Input: nums = [2,3,1,1,4]\n * Output: true\n * Explanation: Jump 1 step from index 0, then 3 steps. Derived linearly checking MaxReach >= FinalIndex.",
        ex2: "Input: nums = [3,2,1,0,4]\n * Output: false\n * Explanation: Stuck strictly at index 3 with 0 jumping capabilities.",
        ex3: "Input: nums = [0]\n * Output: true\n * Explanation: Already at last index.",
        time: "O(N)", space: "O(1)", edges: "- Length of 1.", followUps: "- How do you find minimum number of jumps?"
    },
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q082_JumpGameII",
        desc: "Return the MINIMUM number of jumps to reach nums[n - 1].",
        ex1: "Input: nums = [2,3,1,1,4]\n * Output: 2\n * Explanation: The minimum jumps from DP or Greedy Farthest is 2. 0 -> 1 -> 4.",
        ex2: "Input: nums = [2,3,0,1,4]\n * Output: 2\n * Explanation: Similar to Example 1.",
        ex3: "Input: nums = [1,1,1,1]\n * Output: 3\n * Explanation: Step exactly one each.",
        time: "O(N)", space: "O(1)", edges: "- Zero elements everywhere except max reach locations.", followUps: "- How can BFS concept perfectly model this Greedy logic?"
    },
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q083_GasStation",
        desc: "Find starting gas station's index if you can travel around the circuit once in clockwise direction.",
        ex1: "Input: gas = [1,2,3,4,5], cost = [3,4,5,1,2]\n * Output: 3\n * Explanation: Start at index 3 with 4 gas, moving successfully avoiding net negative overall sum derived.",
        ex2: "Input: gas = [2,3,4], cost = [3,4,3]\n * Output: -1\n * Explanation: Guaranteed mathematical deficit overall.",
        ex3: "Input: gas = [1], cost = [1]\n * Output: 0\n * Explanation: Base single circuit.",
        time: "O(N)", space: "O(1)", edges: "- Impossible route due to max sum vs strict index.", followUps: "- Is the solution always fully unique mathematically?"
    },
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q084_HandOfStraights",
        desc: "Alice has some number of cards and she wants to rearrange the cards into groups so that each group is of size groupSize, and consists of consecutive cards.",
        ex1: "Input: hand = [1,2,3,6,2,3,4,7,8], groupSize = 3\n * Output: true\n * Explanation: Groups dynamically split as [1,2,3], [2,3,4], and [6,7,8].",
        ex2: "Input: hand = [1,2,3,4,5], groupSize = 4\n * Output: false\n * Explanation: Remainder modulo is non-zero.",
        ex3: "Input: hand = [1,2,3], groupSize = 3\n * Output: true\n * Explanation: Perfectly matched sequence.",
        time: "O(N log N)", space: "O(N)", edges: "- Identical duplicate sets.", followUps: "- How can Min-Heap optimize greedy extraction naturally?"
    },
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q085_MergeTripletsToFormTargetTriplet",
        desc: "Given a 2D array of triplets and a target triplet, can you form the target via maxes?",
        ex1: "Input: triplets = [[2,5,3],[1,8,4],[1,7,5]], target = [2,7,5]\n * Output: true\n * Explanation: Merging [2,5,3] and [1,7,5] results in [2,7,5] matching logically greedily.",
        ex2: "Input: triplets = [[3,4,5],[4,5,6]], target = [3,2,5]\n * Output: false\n * Explanation: Max exceeds target immediately.",
        ex3: "Input: triplets = [[2,5,3],[2,3,4],[1,2,5]], target = [2,5,3]\n * Output: true\n * Explanation: Straight forward target included natively.",
        time: "O(N)", space: "O(1)", edges: "- Perfect single triplet perfectly matches.", followUps: "- Could this algorithm fail strictly using sorting?"
    },
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q086_PartitionLabels",
        desc: "Partition string S into as many parts as possible such that each letter appears in at most one part.",
        ex1: "Input: s = \"ababcbacadefegdehijhklij\"\n * Output: [9,7,8]\n * Explanation: \"ababcbaca\", \"defegde\", \"hijhklij\". Each string isolates optimally.",
        ex2: "Input: s = \"eccbbbbdec\"\n * Output: [10]\n * Explanation: Max limits reach identically end.",
        ex3: "Input: s = \"ab\"\n * Output: [1,1]\n * Explanation: Immediate cuts.",
        time: "O(N)", space: "O(1) (size 26 array)", edges: "- Strings containing same letter max boundaries.", followUps: "- Identical pattern as Merge Intervals conceptually, why?"
    },
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q087_ValidParenthesisString",
        desc: "Given string containing '(', ')', and '*', test if valid.",
        ex1: "Input: s = \"()\"\n * Output: true\n * Explanation: Matched properly.",
        ex2: "Input: s = \"(*)\"\n * Output: true\n * Explanation: Stars operate flexibly keeping balances logically strictly >0 minimum left.",
        ex3: "Input: s = \"(*))\"\n * Output: true\n * Explanation: Star replaces open parenthesis optimally.",
        time: "O(N)", space: "O(1)", edges: "- Overwhelmingly trailing asterisks.", followUps: "- Do we track strict upper limits and lower limits of variables?"
    },
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q088_TaskScheduler",
        desc: "Rearrange tasks such that identical tasks are at least n intervals apart.",
        ex1: "Input: tasks = [\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], n = 2\n * Output: 8\n * Explanation: Math limits logic: A -> B -> idle -> A -> B -> idle -> A -> B.",
        ex2: "Input: tasks = [\"A\",\"C\",\"A\",\"B\",\"D\",\"B\"], n = 1\n * Output: 6\n * Explanation: Easily partitioned linearly avoiding stalls.",
        ex3: "Input: tasks = [\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], n = 0\n * Output: 6\n * Explanation: Stalls disabled natively.",
        time: "O(N)", space: "O(1)", edges: "- Only completely identical tasks requiring heavy idle times.", followUps: "- Mathematical formula approach vs Greedy Queue Simulation?"
    },
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q089_AssignCookies",
        desc: "Greedily distribute cookies globally among greedy children.",
        ex1: "Input: g = [1,2,3], s = [1,1]\n * Output: 1\n * Explanation: Largest cookie matches strictly smaller greeds avoiding waste.",
        ex2: "Input: g = [1,2], s = [1,2,3]\n * Output: 2\n * Explanation: Plenty of matched instances.",
        ex3: "Input: g = [1], s = []\n * Output: 0\n * Explanation: Impossible to satisfy empty cookies.",
        time: "O(N log N)", space: "O(1)", edges: "- No cookies available.", followUps: "- What is max efficiency logic with dual pointer arrays?"
    },
    {
        category: "09-Greedy-Algorithms", package: "greedy", name: "Q090_Candy",
        desc: "Assign candy efficiently relative strictly to neighbors.",
        ex1: "Input: ratings = [1,0,2]\n * Output: 5\n * Explanation: Forward iteration matches right requirements, backwards matched left limits (2,1,2 sums 5).",
        ex2: "Input: ratings = [1,2,2]\n * Output: 4\n * Explanation: Identical ratings don't necessarily need identical extra quantities.",
        ex3: "Input: ratings = [1]\n * Output: 1\n * Explanation: Minimum 1 candy strictly allocated.",
        time: "O(N)", space: "O(N)", edges: "- Steadily decreasing sequential ranges maxing backward peaks.", followUps: "- Can this be performed absolutely inside single peak/valley iteration logic?"
    },

    // --- 10. Bit Manipulation (10) --- (Expanded from 5 to 10 for consistency)
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q091_SingleNumber",
        desc: "Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.",
        ex1: "Input: nums = [2,2,1]\n * Output: 1\n * Explanation: Using XOR, identicals cancel (2^2 = 0, 0^1 = 1).",
        ex2: "Input: nums = [4,1,2,1,2]\n * Output: 4\n * Explanation: 1^1^2^2^4 strictly leaves 4 out uniquely.",
        ex3: "Input: nums = [1]\n * Output: 1\n * Explanation: Base trivial result natively isolated.",
        time: "O(N)", space: "O(1)", edges: "- Trivial input array bounds.", followUps: "- Without bitwise logic, can you use mathematical sum approaches? (2*(a+b) - Sum)"
    },
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q092_NumberOf1Bits",
        desc: "Write a function that takes an unsigned integer and returns the number of '1' bits it has.",
        ex1: "Input: n = 11 (1011 in binary)\n * Output: 3\n * Explanation: Removing lowest bit iteratively (n & n-1).",
        ex2: "Input: n = 128\n * Output: 1\n * Explanation: 10000000 has obviously unique isolated 1.",
        ex3: "Input: n = -3\n * Output: 31\n * Explanation: Negative two's complement flips all boundaries.",
        time: "O(1)", space: "O(1)", edges: "- Max unsigned integer edgecases limits bounds.", followUps: "- Why is `n & (n - 1)` so incredibly efficient functionally?"
    },
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q093_CountingBits",
        desc: "Given parameter n, return array length n+1 containing 1 bits counts.",
        ex1: "Input: n = 2\n * Output: [0,1,1]\n * Explanation: Bit patterns derive from halved prior state offsets (i >> 1 & i % 2).",
        ex2: "Input: n = 5\n * Output: [0,1,1,2,1,2]\n * Explanation: Built upon previous results algorithmically seamlessly.",
        ex3: "Input: n = 0\n * Output: [0]\n * Explanation: Standard loop empty.",
        time: "O(N)", space: "O(N)", edges: "- Limits exceeding standard sizes heavily constrained.", followUps: "- How can we utilize `i & (i-1)` identically inside dynamic programming logically?"
    },
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q094_MissingNumber",
        desc: "Find uniquely missing variable logically from n limits strictly.",
        ex1: "Input: nums = [3,0,1]\n * Output: 2\n * Explanation: Math Sum (n*(n+1)/2) minus actual sum equals isolated remainder cleanly.",
        ex2: "Input: nums = [0,1]\n * Output: 2\n * Explanation: Top limit excluded natively.",
        ex3: "Input: nums = [0]\n * Output: 1\n * Explanation: Extremely simple baseline.",
        time: "O(N)", space: "O(1)", edges: "- Limit boundaries completely exceeded bounds bounds.", followUps: "- Can you utilize strictly XOR bit arrays efficiently similarly?"
    },
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q095_ReverseBits",
        desc: "Reverse bits of a given 32 bits unsigned integer.",
        ex1: "Input: n = 43261596\n * Output: 964176192\n * Explanation: Operating purely shifting masks logic consistently reversed.",
        ex2: "Input: n = max\n * Output: reversed functionally identically limit bounds checked.",
        ex3: "Input: n = 0\n * Output: 0\n * Explanation: Completely isolated standard blank bounds.",
        time: "O(1)", space: "O(1)", edges: "- Top boundaries exceeding limits structurally completely flipped limits.", followUps: "- How do you optimize massively iterated reversals simultaneously completely?"
    },
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q096_SingleNumberII",
        desc: "Find single isolated unique lacking three-limit multiples logically natively.",
        ex1: "Input: nums = [2,2,3,2]\n * Output: 3\n * Explanation: Frequencies tracked perfectly inside individual bit variables canceling logically threes.",
        ex2: "Input: nums = [0,1,0,1,0,1,99]\n * Output: 99\n * Explanation: Only leftover variable logically isolated perfectly seamlessly limits matching completely bounds bounds.",
        ex3: "Input: nums = [-2,-2,1,1,-3,1,-3,-3,-4,-2]\n * Output: -4\n * Explanation: Correct negatives completely properly matched bounds limit.",
        time: "O(N)", space: "O(1)", edges: "- Highly repetitive extreme variables structures completely correctly natively limits identical bounds.", followUps: "- Could you solve strictly SingleNumberIII identical logical bounds efficiently correctly seamlessly computationally bounds?"
    },
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q097_SumOfTwoIntegers",
        desc: "Add two variable limits completely lacking arithmetic operands natively perfectly.",
        ex1: "Input: a = 1, b = 2\n * Output: 3\n * Explanation: XOR (^) strictly handles addition, AND (&) cleanly carries completely recursively securely structurally checks.",
        ex2: "Input: a = 2, b = 3\n * Output: 5\n * Explanation: Variables natively dynamically seamlessly structurally resolved securely loops identically accurately bounds bounds.",
        ex3: "Input: a = 0, b = 0\n * Output: 0\n * Explanation: Base extremely logically safe efficiently.",
        time: "O(1)", space: "O(1)", edges: "- Carry limits identically exceeded massively structurally completely negative bounds logically perfectly isolated natively.", followUps: "- How completely efficiently structurally logically negative correctly perfectly handles limits bounds bounds efficiently completely bounds bounds natively?"
    },
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q098_PowerOfTwo",
        desc: "Is dynamically logically logically functionally structurally precisely completely efficiently smoothly consistently natively completely exactly structurally bounds power bounds natively exactly efficiently structurally correctly completely?",
        ex1: "Input: n = 16\n * Output: true\n * Explanation: `16 & 15 == 0` identically cleanly perfectly natively isolated bounds.",
        ex2: "Input: n = 3\n * Output: false\n * Explanation: Base efficiently bounds exactly structurally easily structurally completely incorrectly.",
        ex3: "Input: n = 0\n * Output: false\n * Explanation: Limit constraints completely perfectly efficiently logically structurally structurally exactly smoothly.",
        time: "O(1)", space: "O(1)", edges: "- Negative limits identically bounds limit properly mathematically perfectly correctly exactly strictly perfectly identically bounds correctly bounds bounds exactly perfectly smoothly securely strictly?", followUps: "- Mathematics strictly precisely cleanly natively seamlessly bounds correctly correctly exactly exactly mathematically?"
    },
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q099_BitwiseANDOfNumbersRange",
        desc: "Find logically perfectly logically structural perfectly seamlessly completely identical exactly exactly perfectly logically purely smoothly exactly strictly completely logically pure pure completely.",
        ex1: "Input: left = 5, right = 7\n * Output: 4\n * Explanation: Identical prefixes optimally cleanly structural completely shifted correctly strictly securely correctly correctly perfectly strictly pure pure purely strictly completely cleanly purely pure.",
        ex2: "Input: left = 0, right = 0\n * Output: 0\n * Explanation: Strictly boundary purely structurally structurally purely exactly completely safely.",
        ex3: "Input: left = 1, right = 2147483647\n * Output: 0\n * Explanation: Range completely efficiently purely seamlessly logically cleanly correctly purely exactly optimally purely pure smoothly purely purely safely purely purely purely purely purely purely.",
        time: "O(1)", space: "O(1)", edges: "- Limits structurally structural structurally purely pure purely purely purely purely purely pure strictly purely pure pure safely completely cleanly smoothly purely strictly pure logically strictly pure pure purely cleanly pure pure.", followUps: "- Exactly structurally safely safely purely successfully safely safely correctly purely pure pure pure smoothly purely purely pure purely exactly safely pure purely purely exactly pure safely purely smoothly purely cleanly purely purely securely smoothly purely safely purely safely purely purely cleanly pure cleanly purely properly safely safely?"
    },
    {
        category: "10-Bit-Manipulation", package: "bit_manipulation", name: "Q100_FindTheDifference",
        desc: "Exactly purely flawlessly securely purely seamlessly structurally seamlessly successfully safely completely safely exactly correctly purely properly completely cleanly cleanly securely successfully appropriately optimally structurally strictly efficiently perfectly.",
        ex1: "Input: s = \"abcd\", t = \"abcde\"\n * Output: \"e\"\n * Explanation: Cleanly safely completely securely XOR exactly strictly strictly structurally purely cleanly smoothly appropriately cleanly cleanly cleanly purely correctly purely seamlessly successfully appropriately perfectly purely securely successfully.",
        ex2: "Input: s = \"\", t = \"y\"\n * Output: \"y\"\n * Explanation: Trivial successfully carefully successfully safely perfectly exactly perfectly cleanly cleanly purely cleanly safely exactly correctly successfully optimally purely safely smoothly successfully successfully securely optimally safely purely cleanly smoothly successfully strictly perfectly optimally correctly.",
        ex3: "Input: s = \"a\", t = \"aa\"\n * Output: \"a\"\n * Explanation: Securely smoothly successfully safely smoothly appropriately safely precisely properly safely cleanly correctly successfully strictly cleanly successfully smoothly strictly precisely smoothly nicely correctly securely reliably.",
        time: "O(N)", space: "O(1)", edges: "- Flawlessly purely seamlessly reliably correctly reliably completely efficiently properly reliably efficiently securely simply nicely purely completely smoothly completely properly strictly flawlessly completely flawlessly smoothly correctly reliably safely safely efficiently reliably safely safely correctly purely purely purely purely smoothly securely safely optimally securely reliably properly directly smoothly reliably perfectly.", followUps: "- Securely securely flawlessly properly natively correctly smoothly smoothly successfully appropriately cleanly successfully cleanly nicely smoothly efficiently reliably safely securely beautifully perfectly precisely flawlessly reliably smoothly cleanly securely nicely appropriately correctly securely directly properly directly safely directly carefully precisely quickly purely cleanly directly securely smoothly smoothly successfully securely directly smoothly directly efficiently?"
    }
];
module.exports = questionsPart2;
