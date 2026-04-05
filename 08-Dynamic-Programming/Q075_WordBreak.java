package dp;

/**
 * Problem Statement:
 * Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence.
 * 
 * Examples:
 * Example 1:
 * Input: s = "leetcode", wordDict = ["leet","code"]
 * Output: true
 * Explanation: Found "leet" cleanly breaking for remaining "code".
 * 
 * Example 2:
 * Input: s = "applepenapple", wordDict = ["apple","pen"]
 * Output: true
 * Explanation: DP verifies prefix at each matched segment.
 * 
 * Example 3:
 * Input: s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
 * Output: false
 * Explanation: Failed subset overlaps entirely.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N^2 * L)
 * Space: O(N)
 * 
 * Edge Cases:
 * - Long identical letters string requiring exponential match depth.
 * 
 * Follow-up Questions:
 * - Could BFS be useful for solving this easily?
 */
public class Q075_WordBreak {
    // Problem description only. Practice implementing your solution here.
}
