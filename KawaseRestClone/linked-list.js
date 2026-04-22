/**
 * Linked List Implementation for Recently Viewed Items
 */
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

class LinkedList {
    constructor(limit = 10) {
        this.head = null;
        this.tail = null;
        this.size = 0;
        this.limit = limit;
    }

    // Add to the front (most recent)
    add(data) {
        // Check if already exists, if so move to front
        this.remove(data.id, data.type);

        const newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }

        this.size++;

        // Enforce limit
        if (this.size > this.limit) {
            this.removeLast();
        }

        this.saveToStorage();
    }

    remove(id, type) {
        let current = this.head;
        while (current) {
            if (current.data.id === id && current.data.type === type) {
                if (current === this.head && current === this.tail) {
                    this.head = null;
                    this.tail = null;
                } else if (current === this.head) {
                    this.head = current.next;
                    this.head.prev = null;
                } else if (current === this.tail) {
                    this.tail = current.prev;
                    this.tail.next = null;
                } else {
                    current.prev.next = current.next;
                    current.next.prev = current.prev;
                }
                this.size--;
                return true;
            }
            current = current.next;
        }
        return false;
    }

    removeLast() {
        if (!this.tail) return;
        if (this.head === this.tail) {
            this.head = null;
            this.tail = null;
        } else {
            this.tail = this.tail.prev;
            this.tail.next = null;
        }
        this.size--;
    }

    toArray() {
        const arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.data);
            current = current.next;
        }
        return arr;
    }

    saveToStorage() {
        localStorage.setItem('recentlyViewed', JSON.stringify(this.toArray()));
    }

    loadFromStorage() {
        const stored = localStorage.getItem('recentlyViewed');
        if (stored) {
            const dataArr = JSON.parse(stored);
            // Clear current list
            this.head = null;
            this.tail = null;
            this.size = 0;
            // Add items in reverse order to maintain sequence
            for (let i = dataArr.length - 1; i >= 0; i--) {
                this.add(dataArr[i]);
            }
        }
    }
}

const recentlyViewedList = new LinkedList(8);
recentlyViewedList.loadFromStorage();

function trackView(id, name, avatar, type) {
    recentlyViewedList.add({ id, name, avatar, type, timestamp: Date.now() });
    renderRecentlyViewed();
}

function renderRecentlyViewed() {
    const containers = document.querySelectorAll('.recently-viewed-list');
    if (containers.length === 0) return;

    const items = recentlyViewedList.toArray();

    containers.forEach(container => {
        if (items.length === 0) {
            container.parentElement.style.display = 'none';
            return;
        }

        container.parentElement.style.display = 'block';
        container.innerHTML = '';

        items.forEach((item, index) => {
            const node = document.createElement('div');
            node.className = 'rv-node';
            node.style.animationDelay = `${index * 0.1}s`;

            node.innerHTML = `
                <div class="rv-avatar">
                    <img src="${item.avatar}" alt="${item.name}">
                    <div class="rv-type-badge ${item.type}">${item.type === 'client' ? 'عميل' : 'موظف'}</div>
                </div>
                <div class="rv-info">
                    <span class="rv-name">${item.name}</span>
                </div>
                ${index < items.length - 1 ? '<div class="rv-connector"><i class="fas fa-link"></i></div>' : ''}
            `;

            container.appendChild(node);
        });
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    renderRecentlyViewed();
});
