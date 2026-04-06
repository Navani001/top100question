package stack_and_queue;

/**
 * Problem Statement:
 * Design a Stack data structure from scratch using an array (or dynamically resizable array).
 * You should implement the following methods:
 * - push(int x): Adds element x to the top of the stack.
 * - pop(): Removes the element on the top of the stack and returns it.
 * - top(): Returns the element on the top of the stack.
 * - empty(): Returns true if the stack is empty, false otherwise.
 * 
 * Examples:
 * Example 1:
 * Input:
 * ["MyStack", "push", "push", "top", "pop", "empty"]
 * [[], [1], [2], [], [], []]
 * Output:
 * [null, null, 2, 2, false]
 * Explanation: Derived via standard array operations tracing index boundaries.
 * 
 * Expected Time & Space Complexity:
 * Time: O(1) for all operations (amortized).
 * Space: O(N) where N is the maximum number of elements in the stack.
 * 
 * Edge Cases:
 * - Calling pop() or top() on an empty stack.
 * - Stack overflow if initialized with a fixed capacity.
 * 
 * Follow-up Questions:
 * - Can you make your stack dynamically resize if it reaches its maximum capacity?
 * - How would you implement this using a Linked List instead?
 */
class Node{
    int data;
    Node next;
    Node(int data){
        this.data=data;
    }
}
public class Q101_ImplementStackFromScratch {

    Node head=null;
    
     public void push(int x) {
        Node temp = new Node(x);
        temp.next = head;   // FIX: link new node to old head
        head = temp;        // move head to new node
    }

        public int pop() {
            if(head==null){
                System.out.print("empty");
                return -1;
            }
            int temp=head.data;
            head=head.next;
            return temp;
        }

        public int top() {
            if(head==null){
                System.out.print("empty");
                return -1;
            }
            
            return head.data;
        }

        public boolean empty() {
           if(head==null) return true;
           return false;
        }
  
}
