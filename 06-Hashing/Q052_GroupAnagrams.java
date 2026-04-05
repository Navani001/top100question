package hashing;

/**
 * Problem Statement:
 * Given an array of strings strs, group the anagrams together. You can return the answer in any order.
 * 
 * Examples:
 * Example 1:
 * Input: strs = ["eat","tea","tan","ate","nat","bat"]
 * Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
 * Explanation: "eat","tea","ate" all sort to "aet", placing them in the same hashmap grouping.
 * 
 * Example 2:
 * Input: strs = [""]
 * Output: [[""]]
 * Explanation: Empty strings group together.
 * 
 * Example 3:
 * Input: strs = ["a"]
 * Output: [["a"]]
 * Explanation: Single word group.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N * K log K)
 * Space: O(N * K)
 * 
 * Edge Cases:
 * - Empty string.
 * 
 * Follow-up Questions:
 * - Can you group them without sorting the strings? (Use character frequency count arrays)
 */
public class Q052_GroupAnagrams {
    // Problem description only. Practice implementing your solution here.
}
