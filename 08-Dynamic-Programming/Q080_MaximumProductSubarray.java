package dp;

/**
 * Problem Statement:
 * Given an integer array nums, find a subarray that has the largest product.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [2,3,-2,4]
 * Output: 6
 * Explanation: Sequence [2,3] is maximum strictly because multiplying -2 flips signs. We derive max/min tracking.
 * 
 * Example 2:
 * Input: nums = [-2,0,-1]
 * Output: 0
 * Explanation: Avoid the negatives resulting in smaller.
 * 
 * Example 3:
 * Input: nums = [0,2]
 * Output: 2
 * Explanation: Sequence [2].
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Contains zero exactly mid array.
 * 
 * Follow-up Questions:
 * - Why track Minimum Product concurrently within loop?
 */
public class Q080_MaximumProductSubarray {
    // Problem description only. Practice implementing your solution here.
}
