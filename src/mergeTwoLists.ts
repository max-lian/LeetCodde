

class ListNode {
    val: number
    next: ListNode | null
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.next = (next === undefined ? null : next)
    }
}

function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
    let res: ListNode | null = null

    let currentNode: ListNode | null = null;
    
    while (list1 && list2) {
        if (list1.val < list2.val) {
            if (!res) {
                res = currentNode = list1;
            } else if (currentNode) {
                currentNode.next = list1;
                currentNode = list1;
            }
            list1 = list1.next;
        } else {
            if (!res) {
                res = currentNode = list2;
            } else if (currentNode) {
                currentNode.next = list2;
                currentNode = list2;
            }
            list2 = list2.next;
        }
    }

    if (list1) {
        if (!res) {
            res = currentNode = list1;
        } else if (currentNode) {
            currentNode.next = list1;
            currentNode = list1;
        }
        list1 = list1.next;
    }

    if (list2) {
        if (!res) {
            res = currentNode = list2;
        } else if (currentNode) {
            currentNode.next = list2;
            currentNode = list2;
        }
        list2 = list2.next;
    }

    return res;
};