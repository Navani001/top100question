package dp;

/**
 * Problem Statement:
 * There is a robot on an m x n grid. Find path counts from Top-Left to Bottom-Right, moving only Down or Right.
 * 
 * Examples:
 * Example 1:
 * Input: m = 3, n = 7
 * Output: 28
 * Explanation: Combination of combinations: C(M+N-2, N-1). DP table addition of up+left.
 * 
 * Example 2:
 * Input: m = 3, n = 2
 * Output: 3
 * Explanation: Grid is smaller.
 * 
 * Example 3:
 * Input: m = 1, n = 1
 * Output: 1
 * Explanation: Only one spot.
 * 
 * Expected Time & Space Complexity:
 * Time: O(M*N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - High values of M/N leading to int overflows.
 * 
 * Follow-up Questions:
 * - Same question but with strictly mathematical combinatorial formulation?
 */
public class Q078_UniquePaths {
    // Problem description only. Practice implementing your solution here.
}
