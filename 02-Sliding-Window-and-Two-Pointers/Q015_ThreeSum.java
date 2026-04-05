package sliding_window_two_pointers;

/**
 * Problem Statement:
 * Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.
Notice that the solution set must not contain duplicate triplets.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [-1,0,1,2,-1,-4]
 * Output: [[-1,-1,2],[-1,0,1]]
 * Explanation: We sort the array first natively, lock one index sequentially natively, and process standard Two-Sum logic dynamically bypassing duplicates consistently.
 * 
 * Example 2:
 * Input: nums = [0,1,1]
 * Output: []
 * Explanation: Impossible to balance non-negatives to 0.
 * 
 * Example 3:
 * Input: nums = [0,0,0]
 * Output: [[0,0,0]]
 * Explanation: Balanced perfectly 0 structurally.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N^2)
 * Space: O(1) (excluding output)
 * 
 * Edge Cases:
 * - Array full of zeroes.
 * - Array does not contain enough elements.
 * 
 * Follow-up Questions:
 * - Can you solve 4Sum with a similar approach?
 */
public class Q015_ThreeSum {
    // Problem description only. Practice implementing your solution here.
}
