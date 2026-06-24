export class MinHeap {
    constructor(compare) {
        this.heap = [];
        this.compare = compare;
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    insert(node) {
        this.heap.push(node);
        this.heapifyUp();
    }

    extractMin() {
        if (this.isEmpty()) return null;

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown();

        return min;
    }

    heapifyUp() {
        let index = this.heap.length - 1;

        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);

            if (
                this.compare(this.heap[parent], this.heap[index]) <= 0
            ) {
                break;
            }

            [this.heap[parent], this.heap[index]] = [
                this.heap[index],
                this.heap[parent],
            ];

            index = parent;
        }
    }

    heapifyDown() {
        let index = 0;

        while (true) {
            let smallest = index;

            const left = 2 * index + 1;
            const right = 2 * index + 2;

            if (
                left < this.heap.length &&
                this.compare(
                    this.heap[left],
                    this.heap[smallest]
                ) < 0
            ) {
                smallest = left;
            }

            if (
                right < this.heap.length &&
                this.compare(
                    this.heap[right],
                    this.heap[smallest]
                ) < 0
            ) {
                smallest = right;
            }

            if (smallest === index) break;

            [this.heap[index], this.heap[smallest]] = [
                this.heap[smallest],
                this.heap[index],
            ];

            index = smallest;
        }
    }
}