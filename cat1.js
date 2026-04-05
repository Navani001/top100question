module.exports = [
    // --- 01. Arrays & Strings (10) ---
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q001_TwoSum",
        desc: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
        ex1: "Input: nums = [2,7,11,15], target = 9\n * Output: [0,1]\n * Explanation: Because nums[0] + nums[1] == 9, we return [0, 1]. The derivation is through iterating and checking map for 9 - nums[i].", ex2: "Input: nums = [3,2,4], target = 6\n * Output: [1,2]\n * Explanation: 3+3 wouldn't work (duplicate index), so we match 2 and 4 at indices 1 and 2.", ex3: "Input: nums = [3,3], target = 6\n * Output: [0,1]\n * Explanation: We match the two separate '3's at indices 0 and 1.",
        time: "O(N)", space: "O(N)",
        edges: "- Array contains duplicate elements.\n * - Array contains negative numbers.\n * - Minimum possible array size (length = 2).",
        followUps: "- Can you do this in less than O(N^2) time complexity?\n * - If the array is sorted, how can you solve it with O(1) space?"
    },
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q002_BestTimeToBuyAndSellStock",
        desc: "You are given an array prices where prices[i] is the price of a given stock on the ith day.\nYou want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.",
        ex1: "Input: prices = [7,1,5,3,6,4]\n * Output: 5\n * Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5. Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.",
        ex2: "Input: prices = [7,6,4,3,1]\n * Output: 0\n * Explanation: Using the minimum tracker, no future price is higher than a previous minimum, so max profit is 0.",
        ex3: "Input: prices = [2,4,1]\n * Output: 2\n * Explanation: Buy at 2 (min so far) and sell at 4 for profit 2. 1 occurs later but cannot be sold at 4.",
        time: "O(N)", space: "O(1)",
        edges: "- Only decreasing prices.\n * - Length of array is 1 (cannot buy and sell).",
        followUps: "- What if you can buy and sell multiple times? (Best Time to Buy and Sell Stock II)"
    },
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q003_MergeIntervals",
        desc: "Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.",
        ex1: "Input: intervals = [[1,3],[2,6],[8,10],[15,18]]\n * Output: [[1,6],[8,10],[15,18]]\n * Explanation: Since intervals [1,3] and [2,6] overlap (3 >= 2), merge them into [1,6].",
        ex2: "Input: intervals = [[1,4],[4,5]]\n * Output: [[1,5]]\n * Explanation: Intervals [1,4] and [4,5] overlap completely at exactly 4, merging to [1,5].",
        ex3: "Input: intervals = [[1,4],[0,4]]\n * Output: [[0,4]]\n * Explanation: Sorted first makes it [0,4], [1,4]. They overlap, so merge to [0,4].",
        time: "O(N log N)", space: "O(N)",
        edges: "- Completely overlapping intervals.\n * - Empty interval list.",
        followUps: "- How do you count the minimum number of arrows to burst balloons? (Similar pattern)"
    },
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q004_ProductOfArrayExceptSelf",
        desc: "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].\nYou must write an algorithm that runs in O(n) time and without using the division operation.",
        ex1: "Input: nums = [1,2,3,4]\n * Output: [24,12,8,6]\n * Explanation: For index 1 (value 2), left product is 1, right product is 3*4=12. 1*12=12.", ex2: "Input: nums = [-1,1,0,-3,3]\n * Output: [0,0,9,0,0]\n * Explanation: Any product with 0 results in 0, except for the index containing 0 itself.", ex3: "Input: nums = [0,0]\n * Output: [0,0]\n * Explanation: With multiple zeros, every index contains at least one zero elsewhere, so all are 0.",
        time: "O(N)", space: "O(1) (ignoring output array)",
        edges: "- Array contains zero once.\n * - Array contains zero multiple times.",
        followUps: "- Could you solve it with exactly O(1) auxiliary space?"
    },
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q005_MaximumSubarray",
        desc: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
        ex1: "Input: nums = [-2,1,-3,4,-1,2,1,-5,4]\n * Output: 6\n * Explanation: The subarray [4,-1,2,1] has the largest sum 6. Kadane's algorithm drops sub-arrays when their running sum drops below 0.",
        ex2: "Input: nums = [1]\n * Output: 1\n * Explanation: Single element makes the maximum itself.", ex3: "Input: nums = [5,4,-1,7,8]\n * Output: 23\n * Explanation: The entire array remains positive cumulatively, so we sum all elements.",
        time: "O(N)", space: "O(1)",
        edges: "- All elements are negative.\n * - A single element array.",
        followUps: "- Can you print the actual subarray, not just the sum?\n * - Can you do it using divide and conquer?"
    },
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q006_RotateImage",
        desc: "You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise).\nYou have to rotate the image in-place, which means you have to modify the input 2D matrix directly.",
        ex1: "Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]\n * Output: [[7,4,1],[8,5,2],[9,6,3]]\n * Explanation: First transpose the matrix (swap (i,j) with (j,i)), then reverse each row.", ex2: "Input: matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]\n * Output: [[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]\n * Explanation: Performed in place moving elements in 4-way cyclical swaps.", ex3: "Input: matrix = [[1]]\n * Output: [[1]]\n * Explanation: Matrix of size 1 unchanged.",
        time: "O(N^2)", space: "O(1)",
        edges: "- 1x1 matrix.\n * - Negative numbers in matrix.",
        followUps: "- Can you rotate it counter-clockwise by 90 degrees?"
    },
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q007_SpiralMatrix",
        desc: "Given an m x n matrix, return all elements of the matrix in spiral order.",
        ex1: "Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]\n * Output: [1,2,3,6,9,8,7,4,5]\n * Explanation: Traverse top row (1,2,3) -> right col (6,9) -> bottom row (8,7) -> left col (4) -> mid (5).", ex2: "Input: matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]\n * Output: [1,2,3,4,8,12,11,10,9,5,6,7]\n * Explanation: Maintains shrinking boundary limits (top/bottom/left/right) continuously.", ex3: "Input: matrix = [[1]]\n * Output: [1]\n * Explanation: Only top row exists.",
        time: "O(M * N)", space: "O(1) (excluding output)",
        edges: "- Single row matrix.\n * - Single column matrix.",
        followUps: "- How can you generate a matrix of dimensions n x n filled with elements from 1 to n^2 in spiral order? (Spiral Matrix II)"
    },
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q008_SetMatrixZeroes",
        desc: "Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's.\nYou must do it in place.",
        ex1: "Input: matrix = [[1,1,1],[1,0,1],[1,1,1]]\n * Output: [[1,0,1],[0,0,0],[1,0,1]]\n * Explanation: Zero found at (1,1). Row 1 and Col 1 are set to zeros.", ex2: "Input: matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]\n * Output: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]\n * Explanation: Track states using the first row and first column strictly to save space.", ex3: "Input: matrix = [[1,0]]\n * Output: [[0,0]]\n * Explanation: 0 at index 1 zeroes out the entire single row.",
        time: "O(M * N)", space: "O(1)",
        edges: "- Multiple zeroes in the same row/col.\n * - Matrix with entirely non-zero elements.",
        followUps: "- Could you devise a constant space solution?"
    },
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q009_LongestCommonPrefix",
        desc: "Write a function to find the longest common prefix string amongst an array of strings.\nIf there is no common prefix, return an empty string \"\".",
        ex1: "Input: strs = [\"flower\",\"flow\",\"flight\"]\n * Output: \"fl\"\n * Explanation: Prefix \"fl\" is logically shared amongst all words. Evaluated by comparing shortest word sequentially.", ex2: "Input: strs = [\"dog\",\"racecar\",\"car\"]\n * Output: \"\"\n * Explanation: None share anything at index 0.", ex3: "Input: strs = [\"a\"]\n * Output: \"a\"\n * Explanation: The prefix of a single element is the element itself.",
        time: "O(S) where S is sum of all characters", space: "O(1)",
        edges: "- Array contains one string.\n * - Array contains identical strings.",
        followUps: "- Can you solve this using a Trie?"
    },
    {
        category: "01-Arrays-and-Strings", package: "arrays_and_strings", name: "Q010_FirstMissingPositive",
        desc: "Given an unsorted integer array nums, return the smallest missing positive integer.\nYou must implement an algorithm that runs in O(n) time and uses constant extra space.",
        ex1: "Input: nums = [1,2,0]\n * Output: 3\n * Explanation: Cycle sort places 1 at index 0, 2 at index 1. Positive 3 is missing naturally from end.", ex2: "Input: nums = [3,4,-1,1]\n * Output: 2\n * Explanation: Cycle placing: nums[0]=1, nums[2]=3, nums[3]=4. Index 1 lacks '2'.", ex3: "Input: nums = [7,8,9,11,12]\n * Output: 1\n * Explanation: Smallest possible valid positive is 1, skipped naturally completely.",
        time: "O(N)", space: "O(1)",
        edges: "- Array is already sorted.\n * - Array contains elements outside the 1..N range.",
        followUps: "- What is the cycle sort pattern and how is it used here?"
    }
];
