package hashing;

/**
 * Problem Statement:
 * Given integer array nums and integer k, return true if there are two distinct indices i and j such that nums[i] == nums[j] and abs(i - j) <= k.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [1,2,3,1], k = 3
 * Output: true
 * Explanation: Indices 0 and 3 are identical and 3-0 <= 3.
 * 
 * Example 2:
 * Input: nums = [1,0,1,1], k = 1
 * Output: true
 * Explanation: Indices 2 and 3 match and are 1 distance apart.
 * 
 * Example 3:
 * Input: nums = [1,2,3,1,2,3], k = 2
 * Output: false
 * Explanation: No matches within a sliding window of diameter 2.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(K)
 * 
 * Edge Cases:
 * - k = 0.
 * 
 * Follow-up Questions:
 * - Can this be implemented keeping maximum K size Hash Set?
 */
public class Q057_ContainsDuplicateII {
    // Problem description only. Practice implementing your solution here.
}
