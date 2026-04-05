package greedy;

/**
 * Problem Statement:
 * You are initially positioned at the array's first index. Each element represents maximum jump length. Return true if you can reach the last index.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [2,3,1,1,4]
 * Output: true
 * Explanation: Jump 1 step from index 0, then 3 steps. Derived linearly checking MaxReach >= FinalIndex.
 * 
 * Example 2:
 * Input: nums = [3,2,1,0,4]
 * Output: false
 * Explanation: Stuck strictly at index 3 with 0 jumping capabilities.
 * 
 * Example 3:
 * Input: nums = [0]
 * Output: true
 * Explanation: Already at last index.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Length of 1.
 * 
 * Follow-up Questions:
 * - How do you find minimum number of jumps?
 */
public class Q081_JumpGame {
    // Problem description only. Practice implementing your solution here.
}
