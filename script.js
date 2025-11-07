// 待辦事項應用
class TodoList {
    constructor() {
        // 狀態管理
        this.todos = this.loadFromStorage();
        this.currentFilter = 'all';
        this.editingId = null;

        // DOM 元素
        this.todoInput = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.todoList = document.getElementById('todoList');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.clearCompletedBtn = document.getElementById('clearCompleted');
        this.remainingCount = document.getElementById('remainingCount');
        this.allCount = document.getElementById('allCount');
        this.activeCount = document.getElementById('activeCount');
        this.completedCount = document.getElementById('completedCount');

        // 初始化
        this.init();
    }

    init() {
        // 綁定事件
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });

        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.currentTarget.dataset.filter;
                this.setFilter(filter);
            });
        });

        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());

        // 初始化顯示
        this.render();
    }

    // 生成唯一 ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // 新增待辦事項
    addTodo() {
        const text = this.todoInput.value.trim();
        if (text === '') return;

        const todo = {
            id: this.generateId(),
            text: text,
            completed: false,
            createdAt: Date.now()
        };

        this.todos.push(todo);
        this.todoInput.value = '';
        this.saveToStorage();
        this.render();

        // 焦點回到輸入框
        this.todoInput.focus();
    }

    // 切換完成狀態
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveToStorage();
            this.render();
        }
    }

    // 刪除待辦事項
    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveToStorage();
        this.render();
    }

    // 開始編輯
    startEdit(id) {
        this.editingId = id;
        this.render();

        // 聚焦並選擇編輯輸入框
        const editInput = document.querySelector(`[data-edit-id="${id}"]`);
        if (editInput) {
            editInput.focus();
            editInput.select();
        }
    }

    // 儲存編輯
    saveEdit(id, newText) {
        const text = newText.trim();
        if (text === '') {
            this.deleteTodo(id);
        } else {
            const todo = this.todos.find(t => t.id === id);
            if (todo) {
                todo.text = text;
                this.saveToStorage();
            }
        }
        this.editingId = null;
        this.render();
    }

    // 取消編輯
    cancelEdit() {
        this.editingId = null;
        this.render();
    }

    // 設定過濾器
    setFilter(filter) {
        this.currentFilter = filter;

        // 更新按鈕狀態
        this.filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });

        this.render();
    }

    // 清除已完成
    clearCompleted() {
        this.todos = this.todos.filter(t => !t.completed);
        this.saveToStorage();
        this.render();
    }

    // 取得過濾後的待辦事項
    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'active':
                return this.todos.filter(t => !t.completed);
            case 'completed':
                return this.todos.filter(t => t.completed);
            default:
                return this.todos;
        }
    }

    // 更新統計數字
    updateCounts() {
        const activeCount = this.todos.filter(t => !t.completed).length;
        const completedCount = this.todos.filter(t => t.completed).length;

        this.remainingCount.textContent = activeCount;
        this.allCount.textContent = this.todos.length;
        this.activeCount.textContent = activeCount;
        this.completedCount.textContent = completedCount;

        // 更新清除按鈕狀態
        this.clearCompletedBtn.disabled = completedCount === 0;
    }

    // 渲染待辦事項
    render() {
        const filteredTodos = this.getFilteredTodos();

        // 清空列表
        this.todoList.innerHTML = '';

        // 如果沒有待辦事項，顯示空狀態
        if (filteredTodos.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';

            if (this.todos.length === 0) {
                emptyState.textContent = '沒有待辦事項，新增一個開始吧！';
            } else {
                const messages = {
                    active: '沒有進行中的待辦事項！',
                    completed: '還沒有完成的待辦事項！'
                };
                emptyState.textContent = messages[this.currentFilter] || '沒有待辦事項';
            }

            this.todoList.appendChild(emptyState);
        } else {
            // 渲染待辦事項
            filteredTodos.forEach(todo => {
                const li = this.createTodoElement(todo);
                this.todoList.appendChild(li);
            });
        }

        // 更新統計
        this.updateCounts();
    }

    // 創建待辦事項元素
    createTodoElement(todo) {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) li.classList.add('completed');
        if (this.editingId === todo.id) li.classList.add('editing');

        // 複選框
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-checkbox';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', () => this.toggleTodo(todo.id));

        // 待辦文字
        const text = document.createElement('span');
        text.className = 'todo-text';
        text.textContent = todo.text;
        text.addEventListener('dblclick', () => {
            if (!todo.completed) {
                this.startEdit(todo.id);
            }
        });

        // 編輯輸入框
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.className = 'todo-edit-input';
        editInput.value = todo.text;
        editInput.dataset.editId = todo.id;
        editInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.saveEdit(todo.id, editInput.value);
            }
        });
        editInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.cancelEdit();
            }
        });
        editInput.addEventListener('blur', () => {
            // 延遲執行，讓其他按鈕點擊事件能先觸發
            setTimeout(() => {
                if (this.editingId === todo.id) {
                    this.saveEdit(todo.id, editInput.value);
                }
            }, 200);
        });

        // 動作按鈕容器
        const actions = document.createElement('div');
        actions.className = 'todo-actions';

        if (this.editingId === todo.id) {
            // 編輯模式：顯示儲存和取消按鈕
            const saveBtn = document.createElement('button');
            saveBtn.className = 'icon-btn save-btn';
            saveBtn.innerHTML = '✓';
            saveBtn.title = '儲存';
            saveBtn.addEventListener('click', () => this.saveEdit(todo.id, editInput.value));

            const cancelBtn = document.createElement('button');
            cancelBtn.className = 'icon-btn cancel-btn';
            cancelBtn.innerHTML = '✕';
            cancelBtn.title = '取消';
            cancelBtn.addEventListener('click', () => this.cancelEdit());

            actions.appendChild(saveBtn);
            actions.appendChild(cancelBtn);
        } else {
            // 一般模式：顯示編輯和刪除按鈕
            const editBtn = document.createElement('button');
            editBtn.className = 'icon-btn edit-btn';
            editBtn.innerHTML = '✎';
            editBtn.title = '編輯';
            editBtn.addEventListener('click', () => this.startEdit(todo.id));

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'icon-btn delete-btn';
            deleteBtn.innerHTML = '✕';
            deleteBtn.title = '刪除';
            deleteBtn.addEventListener('click', () => this.deleteTodo(todo.id));

            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);
        }

        // 組裝元素
        li.appendChild(checkbox);
        li.appendChild(text);
        li.appendChild(editInput);
        li.appendChild(actions);

        return li;
    }

    // 儲存到 localStorage
    saveToStorage() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    // 從 localStorage 載入
    loadFromStorage() {
        const stored = localStorage.getItem('todos');
        return stored ? JSON.parse(stored) : [];
    }
}

// 初始化應用
document.addEventListener('DOMContentLoaded', () => {
    const todoList = new TodoList();
});
