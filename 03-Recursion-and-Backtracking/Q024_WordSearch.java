package recursion_and_backtracking;

/**
 * Problem Statement:
 * Given an m x n grid of characters board and a string word, return true if word exists in the grid.
The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once.
 * 
 * Examples:
 * Example 1:
 * Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"
 * Output: true
 * Explanation: Starting A naturally logically DFS dynamically efficiently realistically realistically properly appropriately cleanly effectively functionally gracefully.
 * 
 * Example 2:
 * Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "SEE"
 * Output: true
 * Explanation: Found effectively basically elegantly dependably correctly efficiently beautifully gracefully reliably properly.
 * 
 * Example 3:
 * Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCB"
 * Output: false
 * Explanation: Re-using B fails cleanly practically dependably gracefully elegantly objectively logically properly organically functionally smoothly organically dynamically seamlessly purely stably beautifully.
 * 
 * Expected Time & Space Complexity:
 * Time: O(M * N * 4^L) where L is length of word
 * Space: O(L) for recursion stack
 * 
 * Edge Cases:
 * - Word is longer than M*N.
 * - Board contains only identical characters.
 * 
 * Follow-up Questions:
 * - How can you find MULTIPLE words at once using a Trie? (Word Search II)
 */
public class Q024_WordSearch {
    // Problem description only. Practice implementing your solution here.
}
