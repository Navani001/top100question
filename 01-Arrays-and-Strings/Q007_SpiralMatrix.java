package arrays_and_strings;

/**
 * Problem Statement:
 * Given an m x n matrix, return all elements of the matrix in spiral order.
 * 
 * Examples:
 * Example 1:
 * Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]
 * Output: [1,2,3,6,9,8,7,4,5]
 * Explanation: Traverse top row (1,2,3) -> right col (6,9) -> bottom row (8,7) -> left col (4) -> mid (5).
 * 
 * Example 2:
 * Input: matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
 * Output: [1,2,3,4,8,12,11,10,9,5,6,7]
 * Explanation: Maintains shrinking boundary limits (top/bottom/left/right) continuously.
 * 
 * Example 3:
 * Input: matrix = [[1]]
 * Output: [1]
 * Explanation: Only top row exists.
 * 
 * Expected Time & Space Complexity:
 * Time: O(M * N)
 * Space: O(1) (excluding output)
 * 
 * Edge Cases:
 * - Single row matrix.
 * - Single column matrix.
 * 
 * Follow-up Questions:
 * - How can you generate a matrix of dimensions n x n filled with elements from 1 to n^2 in spiral order? (Spiral Matrix II)
 */
public class Q007_SpiralMatrix {
    // Problem description only. Practice implementing your solution here.
}
