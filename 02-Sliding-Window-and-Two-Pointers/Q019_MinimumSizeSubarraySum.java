package sliding_window_two_pointers;

/**
 * Problem Statement:
 * Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray, return 0 instead.
 * 
 * Examples:
 * Example 1:
 * Input: target = 7, nums = [2,3,1,2,4,3]
 * Output: 2
 * Explanation: Sequence [4,3] naturally satisfies bounds exactly strictly properly minimum incrementally checking.
 * 
 * Example 2:
 * Input: target = 4, nums = [1,4,4]
 * Output: 1
 * Explanation: Isolated integer safely structurally efficiently matches target.
 * 
 * Example 3:
 * Input: target = 11, nums = [1,1,1,1,1,1,1,1]
 * Output: 0
 * Explanation: Aggregated variables natively failed reaching target structurally correctly safely.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Entire array sum is less than target.
 * - Single element is greater than or equal to target.
 * 
 * Follow-up Questions:
 * - If you have solved it in O(n) time, can you devise an O(n log n) solution using binary search?
 */
public class Q019_MinimumSizeSubarraySum {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        int[] arr={2,3,1,2,4,3};
        int sum=0;
        int left=0;
        int len=Integer.MAX_VALUE;
        int target=7;
        for(int i=0;i<arr.length;i++){
            sum=sum+arr[i];
            while(sum>target){
                len=Math.min(len,i-left+1);
                sum-=arr[left];
                left++;
            }
        }
        System.out.print(len);

    }
}
