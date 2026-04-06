package stack_and_queue;

/**
 * Problem Statement:
 * Design a Queue data structure from scratch. You can use an array or linked list structure.
 * You should implement the following methods:
 * - enqueue(int x): Adds element x to the back of the queue.
 * - dequeue(): Removes the element from the front of the queue and returns it.
 * - peek(): Returns the element at the front of the queue without removing it.
 * - empty(): Returns true if the queue is empty, false otherwise.
 * 
 * Examples:
 * Example 1:
 * Input:
 * ["MyQueue", "enqueue", "enqueue", "peek", "dequeue", "empty"]
 * [[], [1], [2], [], [], []]
 * Output:
 * [null, null, null, 1, 1, false]
 * Explanation: Derived via standard head/tail pointer operations tracking sequence.
 * 
 * Expected Time & Space Complexity:
 * Time: O(1) for all operations.
 * Space: O(N) where N is the maximum number of elements in the queue.
 * 
 * Edge Cases:
 * - Calling dequeue() or peek() on an empty queue.
 * - Implementing a circular queue if using a fixed-size array.
 * 
 * Follow-up Questions:
 * - How would your implementation change if you needed it to be thread-safe (BlockingQueue)?
 * - Design a circular queue (Ring Buffer).
 */
class Node{
    int data;
    Node next;
    Node(int data){
        this.data=data;
    }
}
public class Q102_ImplementQueueFromScratch {

        Node head=null;
        Node tail=null;
        public void enqueue(int x) {
        Node temp=Node(x);
          if(head==null){
            head=temp;
            tail=temp;
          }else{
            tail.next=temp;
            tail=temp;
          }

        }

        public int dequeue() {
            if(head==null){
                System.out.print("empty");
                return -1;
            }
            int tem=head.data;
            head=head.next;
            return tem;
        }

        public int peek() {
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
