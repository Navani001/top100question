package arrays_and_strings;

import java.util.Arrays;

/**
 * Problem Statement:
 * Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].
You must write an algorithm that runs in O(n) time and without using the division operation.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [1,2,3,4]
 * Output: [24,12,8,6]
 * Explanation: For index 1 (value 2), left product is 1, right product is 3*4=12. 1*12=12.
 * 
 * Example 2:
 * Input: nums = [-1,1,0,-3,3]
 * Output: [0,0,9,0,0]
 * Explanation: Any product with 0 results in 0, except for the index containing 0 itself.
 * 
 * Example 3:
 * Input: nums = [0,0]
 * Output: [0,0]
 * Explanation: With multiple zeros, every index contains at least one zero elsewhere, so all are 0.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1) (ignoring output array)
 * 
 * Edge Cases:
 * - Array contains zero once.
 * - Array contains zero multiple times.
 * 
 * Follow-up Questions:
 * - Could you solve it with exactly O(1) auxiliary space?
 */
public class Q004_ProductOfArrayExceptSelf {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        
        int[] arr={1,2,3,4};
        int[] leftPro=new int[arr.length];
        int[] rightPro=new int[arr.length];
        int pro=1;
        for(int i=0;i<arr.length;i++){
            leftPro[i]=pro;
            pro=pro*arr[i];
        }
        pro=1;
        for(int i=arr.length-1;i>=0;i--){
            rightPro[i]=pro;
            pro=pro*arr[i];
        }
        int[] productArr=new int[arr.length];
        for(int i=0;i<arr.length;i++){
            productArr[i]=leftPro[i]*rightPro[i];
        }
        System.out.print(Arrays.toString(productArr));
    }

}
