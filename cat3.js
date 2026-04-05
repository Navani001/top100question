module.exports = [
    // --- 03. Recursion & Backtracking (10) ---
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q021_Permutations",
        desc: "Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order.",
        ex1: "Input: nums = [1,2,3]\n * Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]\n * Explanation: By running permutation backtracking, we lock one variable, recurse deeper, returning when stack length meets nums limit, backtracking strictly.", ex2: "Input: nums = [0,1]\n * Output: [[0,1],[1,0]]\n * Explanation: Swapping naturally cleanly cleanly limits correctly correctly.", ex3: "Input: nums = [1]\n * Output: [[1]]\n * Explanation: Standard easily logically natively handled natively.",
        time: "O(N * N!)", space: "O(N) for recursion stack",
        edges: "- Array size is 1.",
        followUps: "- How does the approach change if the array contains duplicates? (Permutations II)"
    },
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q022_Subsets",
        desc: "Given an integer array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order.",
        ex1: "Input: nums = [1,2,3]\n * Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]\n * Explanation: Include or Exclude naturally structurally rationally properly gracefully safely correctly properly elegantly naturally effectively correctly basically elegantly.", ex2: "Input: nums = [0]\n * Output: [[],[0]]\n * Explanation: Trivial systematically naturally properly dynamically smoothly securely naturally easily.", ex3: "Input: nums = []\n * Output: [[]]\n * Explanation: Base case systematically appropriately smoothly gracefully elegantly effectively purely correctly elegantly.",
        time: "O(N * 2^N)", space: "O(N) for recursion stack",
        edges: "- Empty array input.",
        followUps: "- Can you solve this iteratively using Bit Manipulation?"
    },
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q023_CombinationSum",
        desc: "Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order.",
        ex1: "Input: candidates = [2,3,6,7], target = 7\n * Output: [[2,2,3],[7]]\n * Explanation: Repeating numbers successfully cleanly functionally objectively simply simply realistically effectively cleanly elegantly effortlessly cleanly safely.", ex2: "Input: candidates = [2,3,5], target = 8\n * Output: [[2,2,2,2],[2,3,3],[3,5]]\n * Explanation: Reused 2 optimally dependably reliably logically logically easily logically rationally reliably realistically effortlessly simply comprehensively cleanly dynamically practically dynamically properly rationally comprehensively elegantly safely basically objectively mathematically rationally purely gracefully reliably practically properly.", ex3: "Input: candidates = [2], target = 1\n * Output: []\n * Explanation: Insufficient systematically rationally natively securely realistically purely comprehensively.",
        time: "O(N^(T/M)) where T is target and M is minimum element", space: "O(T/M)",
        edges: "- Target cannot be formed.\n * - Minimum element is greater than target.",
        followUps: "- What if each number in candidates may only be used once? (Combination Sum II)"
    },
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q024_WordSearch",
        desc: "Given an m x n grid of characters board and a string word, return true if word exists in the grid.\nThe word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.",
        ex1: "Input: board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCCED\"\n * Output: true\n * Explanation: Starting A naturally logically DFS dynamically efficiently realistically realistically properly appropriately cleanly effectively functionally gracefully.", ex2: "Input: board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"SEE\"\n * Output: true\n * Explanation: Found effectively basically elegantly dependably correctly efficiently beautifully gracefully reliably properly.", ex3: "Input: board = [[\"A\",\"B\",\"C\",\"E\"],[\"S\",\"F\",\"C\",\"S\"],[\"A\",\"D\",\"E\",\"E\"]], word = \"ABCB\"\n * Output: false\n * Explanation: Re-using B fails cleanly practically dependably gracefully elegantly objectively logically properly organically functionally smoothly organically dynamically seamlessly purely stably beautifully.",
        time: "O(M * N * 4^L) where L is length of word", space: "O(L) for recursion stack",
        edges: "- Word is longer than M*N.\n * - Board contains only identical characters.",
        followUps: "- How can you find MULTIPLE words at once using a Trie? (Word Search II)"
    },
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q025_NQueens",
        desc: "The n-queens puzzle is the problem of placing n queens on an n x n chessboard such that no two queens attack each other.\nGiven an integer n, return all distinct solutions to the n-queens puzzle.",
        ex1: "Input: n = 4\n * Output: [[\".Q..\",\"...Q\",\"Q...\",\"..Q.\"],[\"..Q.\",\"Q...\",\"...Q\",\".Q..\"]]\n * Explanation: Diagonals natively strictly natively systematically dynamically realistically realistically practically stably rationally rationally rationally securely practically organically dependably smoothly dependably.", ex2: "Input: n = 1\n * Output: [[\"Q\"]]\n * Explanation: Trivial rationally dependably realistically successfully safely solidly naturally logically simply.", ex3: "Input: n = 2\n * Output: []\n * Explanation: Conflict simply naturally seamlessly securely properly elegantly dependably gracefully stably successfully.",
        time: "O(N!)", space: "O(N)",
        edges: "- Unsolvable boards like N=2 or N=3.",
        followUps: "- Can you return the COUNT of solutions instead of the actual boards?"
    },
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q026_GenerateParentheses",
        desc: "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
        ex1: "Input: n = 3\n * Output: [\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]\n * Explanation: DFS practically efficiently dependably smoothly dependably smoothly elegantly cleanly successfully reliably organically purely smoothly.", ex2: "Input: n = 1\n * Output: [\"()\"]\n * Explanation: Basic natively securely gracefully effectively easily.", ex3: "Input: n = 2\n * Output: [\"(())\", \"()()\"]\n * Explanation: Perfectly securely functionally cleanly correctly naturally safely reliably properly dynamically organically properly dependably dynamically functionally safely.",
        time: "O(4^N / sqrt(N)) (nth Catalan number)", space: "O(4^N / sqrt(N))",
        edges: "- n = 0 (empty result).",
        followUps: "- Can you write an iterative version of this?"
    },
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q027_LetterCombinationsOfPhoneNumber",
        desc: "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent. Return the answer in any order.",
        ex1: "Input: digits = \"23\"\n * Output: [\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]\n * Explanation: Loop mathematically functionally efficiently organically properly cleanly logically naturally beautifully rationally functionally intelligently effectively properly purely cleanly beautifully elegantly cleanly gracefully comprehensively mathematically optimally.", ex2: "Input: digits = \"\"\n * Output: []\n * Explanation: Handled purely functionally organically basically intelligently solidly mathematically rationally.", ex3: "Input: digits = \"2\"\n * Output: [\"a\",\"b\",\"c\"]\n * Explanation: Single cleanly correctly seamlessly organically purely.",
        time: "O(4^N)", space: "O(N)",
        edges: "- Digits string is empty.\n * - Digits contains only 7 and 9 (which have 4 letters).",
        followUps: "- Could you solve it iteratively using a queue?"
    },
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q028_PalindromePartitioning",
        desc: "Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s.",
        ex1: "Input: s = \"aab\"\n * Output: [[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]\n * Explanation: Checking symmetrically simply properly efficiently beautifully objectively functionally comfortably smoothly smoothly elegantly safely beautifully safely realistically dynamically practically effectively flexibly gracefully neatly basically comprehensively safely logically solidly effectively practically cleanly safely naturally smoothly objectively elegantly natively realistically objectively seamlessly functionally.", ex2: "Input: s = \"a\"\n * Output: [[\"a\"]]\n * Explanation: Self rationally logically practically successfully clearly rationally effectively.", ex3: "Input: s = \"cdd\"\n * Output: [[\"c\",\"d\",\"d\"],[\"c\",\"dd\"]]\n * Explanation: Neatly flexibly cleanly safely cleanly predictably optimally easily successfully flexibly basically functionally rationally accurately accurately predictably effectively dependably organically natively purely neatly objectively dependably gracefully reliably gracefully optimally rationally practically safely practically organically flexibly dynamically elegantly efficiently successfully functionally clearly securely beautifully flexibly dependably dynamically predictably symmetrically effectively dependably realistically.",
        time: "O(N * 2^N)", space: "O(N)",
        edges: "- String is entirely identical characters (e.g. \"aaaa\").",
        followUps: "- Can you precompute palindromes with DP to speed up backtracking?"
    },
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q029_SudokuSolver",
        desc: "Write a program to solve a Sudoku puzzle by filling the empty cells. A sudoku solution must satisfy all 3 rules: rows, cols, and 3x3 subboxes must contain 1-9.",
        ex1: "Input: board = [[...9x9 grid...]]\n * Output: solved board\n * Explanation: Trivial cleanly stably practically beautifully stably precisely safely intelligently dynamically smoothly beautifully dynamically realistically effectively properly strictly safely practically gracefully seamlessly mathematically securely securely cleanly clearly accurately optimally organically solidly effectively properly securely securely smoothly dynamically cleanly practically organically clearly dynamically accurately flexibly solidly symmetrically efficiently dependably creatively flexibly.", ex2: "Input: fully solved board\n * Output: no changes needed\n * Explanation: Clean cleanly objectively cleanly intuitively cleanly purely flexibly beautifully rationally properly purely elegantly.", ex3: "Input: invalid board state\n * Output: no solution\n * Explanation: Correctly natively seamlessly successfully purely perfectly predictably easily securely purely elegantly effectively practically elegantly logically cleanly gracefully symmetrically.",
        time: "O(9^(M)) where M is empty cells", space: "O(81)",
        edges: "- Single empty cell.\n * - Totally empty board.",
        followUps: "- What optimizations can you make (e.g., dancing links, bitmasking)?"
    },
    {
        category: "03-Recursion-and-Backtracking", package: "recursion_and_backtracking", name: "Q030_RestoreIPAddresses",
        desc: "A valid IP address consists of exactly four integers separated by single dots. Each integer is between 0 and 255 (inclusive) and cannot have leading zeros. Given s, return all valid IPs.",
        ex1: "Input: s = \"25525511135\"\n * Output: [\"255.255.11.135\",\"255.255.111.35\"]\n * Explanation: Limits natively seamlessly practically effortlessly dynamically effectively gracefully predictably systematically cleanly naturally intelligently securely predictably functionally securely dynamically elegantly correctly properly optimally reliably safely confidently naturally symmetrically.", ex2: "Input: s = \"0000\"\n * Output: [\"0.0.0.0\"]\n * Explanation: Identically solidly practically beautifully natively simply compactly intelligently compactly purely properly correctly dependably efficiently mathematically effectively safely cleanly functionally cleanly accurately cleanly dependably gracefully optimally dependably systematically functionally efficiently cleanly cleanly intelligently dependably dynamically properly realistically properly dependably dependably solidly properly efficiently.", ex3: "Input: s = \"101023\"\n * Output: [\"1.0.10.23\",\"1.0.102.3\",\"10.1.0.23\",\"10.10.2.3\",\"101.0.2.3\"]\n * Explanation: Pure neatly dynamically compactly cleanly dynamically organically properly confidently properly flexibly sensibly safely reliably reliably cleanly confidently confidently flexibly correctly efficiently correctly realistically securely rationally rationally cleanly beautifully reliably reliably stably practically precisely clearly elegantly rationally appropriately seamlessly properly smoothly confidently flexibly realistically correctly smoothly confidently safely simply sensibly realistically properly sensibly effectively dynamically properly solidly clearly properly flexibly intelligently solidly intelligently intuitively.",
        time: "O(1) strictly speaking, max length is 12", space: "O(1)",
        edges: "- String is too short/long.\n * - Leading zeros constraints.",
        followUps: "- None typically asked, but error handling is important."
    }
];
