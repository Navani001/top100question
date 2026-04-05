package dp;

/**
 * Problem Statement:
 * Given an integer array nums, return the length of the longest strictly increasing subsequence.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [10,9,2,5,3,7,101,18]
 * Output: 4
 * Explanation: The longest subsequence is [2,3,7,101]. Derived via nested iterative DP checking max previous sequence.
 * 
 * Example 2:
 * Input: nums = [0,1,0,3,2,3]
 * Output: 4
 * Explanation: Sequencs 0->1->2->3.
 * 
 * Example 3:
 * Input: nums = [7,7,7,7,7,7,7]
 * Output: 1
 * Explanation: Identical numbers don't strictly increase.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N log N) optimally
 * Space: O(N)
 * 
 * Edge Cases:
 * - Decreasing array.
 * 
 * Follow-up Questions:
 * - Can you solve it dynamically picking via Binary Search Patience Sort?
 */
public class Q073_LongestIncreasingSubsequence {
    // Problem description only. Practice implementing your solution here.
}
