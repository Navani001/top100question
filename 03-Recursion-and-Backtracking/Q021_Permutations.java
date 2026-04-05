package recursion_and_backtracking;

/**
 * Problem Statement:
 * Given an array nums of distinct integers, return all the possible permutations. You can return the answer in any order.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [1,2,3]
 * Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
 * Explanation: By running permutation backtracking, we lock one variable, recurse deeper, returning when stack length meets nums limit, backtracking strictly.
 * 
 * Example 2:
 * Input: nums = [0,1]
 * Output: [[0,1],[1,0]]
 * Explanation: Swapping naturally cleanly cleanly limits correctly correctly.
 * 
 * Example 3:
 * Input: nums = [1]
 * Output: [[1]]
 * Explanation: Standard easily logically natively handled natively.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N * N!)
 * Space: O(N) for recursion stack
 * 
 * Edge Cases:
 * - Array size is 1.
 * 
 * Follow-up Questions:
 * - How does the approach change if the array contains duplicates? (Permutations II)
 */
public class Q021_Permutations {
    // Problem description only. Practice implementing your solution here.
}
