package hashing;

/**
 * Problem Statement:
 * Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [100,4,200,1,3,2]
 * Output: 4
 * Explanation: The longest consecutive elements sequence is [1, 2, 3, 4] derived by finding 1 (since 1-1=0 is not in set) then checking 2,3,4 exist. Length is 4.
 * 
 * Example 2:
 * Input: nums = [0,3,7,2,5,8,4,6,0,1]
 * Output: 9
 * Explanation: The sequence 0 through 8.
 * 
 * Example 3:
 * Input: nums = [1,2,0,1]
 * Output: 3
 * Explanation: The sequence is [0,1,2] ignoring duplicate 1.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - Contains duplicates in sequence.
 * 
 * Follow-up Questions:
 * - Why is the inner loop strictly O(N) aggregate?
 */
public class Q054_LongestConsecutiveSequence {
    // Problem description only. Practice implementing your solution here.
}
