package stack_and_queue;

import java.util.Stack;

/**
 * Problem Statement:
 * Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.
 * 
 * Examples:
 * Example 1:
 * Input: ["MinStack","push","push","push","getMin","pop","top","getMin"]
 * [[],[-2],[0],[-3],[],[],[],[]]
 * Output: [null,null,null,null,-3,null,0,-2]
 * Explanation: Parallel stack inherently mathematically seamlessly naturally reliably consistently rationally natively effectively dynamically efficiently tracks purely purely gracefully smoothly gracefully dynamically logically logically appropriately objectively smartly.
 * 
 * Example 2:
 * N/A
 * 
 * Example 3:
 * N/A
 * 
 * Expected Time & Space Complexity:
 * Time: O(1)
 * Space: O(N)
 * 
 * Edge Cases:
 * - Pop from empty stack.
 * 
 * Follow-up Questions:
 * - How can you optimize the space if push/pop are called many times with the same minimum?
 */
class MinStack{
        Stack<Integer> stack=new Stack<>();
        Stack<Integer> minStack=new Stack<>();
        void push(Integer a){
            stack.add(a);

            if(minStack.isEmpty() || minStack.peek()>=a){
                minStack.push(a);
            }
        }
        void pop(){
            int temp=stack.pop();
            if(minStack.peek()==temp){
                minStack.pop();
            }
        }
        int getMin(){
            return minStack.peek();
        }
}
public class Q032_MinStack {

    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        
        MinStack stack=new MinStack();
        String[] operation={"push","push","push","getMin","pop","top","getMin"};
        Integer[] data={-2,0,-3,0,0,0,0};
        for(int i=0;i<operation.length;i++){
            if(operation[i].equals("push")){
                stack.push(data[i]);

            }else if(operation[i].equals("pop")){
                stack.pop();

            }else if(operation[i].equals("getMin")){
                System.out.println(stack.getMin());
            }
        }

    }
}
