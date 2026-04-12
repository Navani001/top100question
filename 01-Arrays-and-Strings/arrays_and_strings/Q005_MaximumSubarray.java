package arrays_and_strings;

/**
 * Problem Statement:
 * Given an integer array nums, find the subarray with the largest sum, and return its sum.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
 * Output: 6
 * Explanation: The subarray [4,-1,2,1] has the largest sum 6. Kadane's algorithm drops sub-arrays when their running sum drops below 0.
 * 
 * Example 2:
 * Input: nums = [1]
 * Output: 1
 * Explanation: Single element makes the maximum itself.
 * 
 * Example 3:
 * Input: nums = [5,4,-1,7,8]
 * Output: 23
 * Explanation: The entire array remains positive cumulatively, so we sum all elements.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - All elements are negative.
 * - A single element array.
 * 
 * Follow-up Questions:
 * - Can you print the actual subarray, not just the sum?
 * - Can you do it using divide and conquer?
 */
public class Q005_MaximumSubarray {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        int[] arr={5,4,-1,7,8};
        int left=0;
        int sum=0;
        int max=0;
        for(int i=0;i<arr.length;i++){
            sum+=arr[i];
            max=Math.max(max,sum);
            while(sum<0){
                sum-=arr[left];
                left++;
            }
        }
        System.out.println(max);
    }
}
