package arrays_and_strings;

/**
 * Problem Statement:
 * Given an unsorted integer array nums, return the smallest missing positive integer.
You must implement an algorithm that runs in O(n) time and uses constant extra space.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [1,2,0]
 * Output: 3
 * Explanation: Cycle sort places 1 at index 0, 2 at index 1. Positive 3 is missing naturally from end.
 * 
 * Example 2:
 * Input: nums = [3,4,-1,1]
 * Output: 2
 * Explanation: Cycle placing: nums[0]=1, nums[2]=3, nums[3]=4. Index 1 lacks '2'.
 * 
 * Example 3:
 * Input: nums = [7,8,9,11,12]
 * Output: 1
 * Explanation: Smallest possible valid positive is 1, skipped naturally completely.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Array is already sorted.
 * - Array contains elements outside the 1..N range.
 * 
 * Follow-up Questions:
 * - What is the cycle sort pattern and how is it used here?
 */
public class Q010_FirstMissingPositive {
    // Problem description only. Practice implementing your solution here.
}
