package stack_and_queue;

/**
 * Problem Statement:
 * Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.
 * 
 * Examples:
 * Example 1:
 * Input: s = "()"
 * Output: true
 * Explanation: Stack perfectly pushes '(' and pops resolving cleanly.
 * 
 * Example 2:
 * Input: s = "()[]{}"
 * Output: true
 * Explanation: Stack successfully organically structurally symmetrically intelligently empties safely.
 * 
 * Example 3:
 * Input: s = "(]"
 * Output: false
 * Explanation: Pushing '(' but encountering ']' functionally securely elegantly compactly cleanly fails correctly.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - String of odd length.
 * - Extremely nested matching string.
 * 
 * Follow-up Questions:
 * - What if there are more bracket types? Does the space complexity change?

 */
import java.util.*;
public class Q031_ValidParentheses {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){

       String test1="({}[]";
       Stack<Character> stack=new Stack<>();
       for(int i=0;i<test1.length();i++){
        Character temp=test1.charAt(i);
        if(temp==')'){
            if(stack.isEmpty() || stack.pop()!='('){
                System.out.println("invalid");
                return ;
            }
            continue;
        }
         if(temp=='}'){
            if(stack.isEmpty() || stack.pop()!='{'){
                System.out.println("invalid");
                return ;
            }
            continue;
        }
         if(temp==']'){
            if(stack.isEmpty() || stack.pop()!='['){
                System.out.println("invalid");
                return ;
            }
            continue;
        }
        stack.push(temp);

       }
       if(!stack.isEmpty()){
           System.out.print("Invalid");

       }else
    System.out.print("valid");

    }
}
