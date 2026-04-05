package arrays_and_strings;

/**
 * Problem Statement:
 * Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
You may assume that each input would have exactly one solution, and you may not use the same element twice.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [2,7,11,15], target = 9
 * Output: [0,1]
 * Explanation: Because nums[0] + nums[1] == 9, we return [0, 1]. The derivation is through iterating and checking map for 9 - nums[i].
 * 
 * Example 2:
 * Input: nums = [3,2,4], target = 6
 * Output: [1,2]
 * Explanation: 3+3 wouldn't work (duplicate index), so we match 2 and 4 at indices 1 and 2.
 * 
 * Example 3:
 * Input: nums = [3,3], target = 6
 * Output: [0,1]
 * Explanation: We match the two separate '3's at indices 0 and 1.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - Array contains duplicate elements.
 * - Array contains negative numbers.
 * - Minimum possible array size (length = 2).
 * 
 * Follow-up Questions:
 * - Can you do this in less than O(N^2) time complexity?
 * - If the array is sorted, how can you solve it with O(1) space?
 */
public class Q001_TwoSum {
    // Problem description only. Practice implementing your solution here.
    
}
