package arrays_and_strings;

/**
 * Problem Statement:
 * Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's.
You must do it in place.
 * 
 * Examples:
 * Example 1:
 * Input: matrix = [[1,1,1],[1,0,1],[1,1,1]]
 * Output: [[1,0,1],[0,0,0],[1,0,1]]
 * Explanation: Zero found at (1,1). Row 1 and Col 1 are set to zeros.
 * 
 * Example 2:
 * Input: matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]
 * Output: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]
 * Explanation: Track states using the first row and first column strictly to save space.
 * 
 * Example 3:
 * Input: matrix = [[1,0]]
 * Output: [[0,0]]
 * Explanation: 0 at index 1 zeroes out the entire single row.
 * 
 * Expected Time & Space Complexity:
 * Time: O(M * N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Multiple zeroes in the same row/col.
 * - Matrix with entirely non-zero elements.
 * 
 * Follow-up Questions:
 * - Could you devise a constant space solution?
 */
public class Q008_SetMatrixZeroes {
    // Problem description only. Practice implementing your solution here.
}
