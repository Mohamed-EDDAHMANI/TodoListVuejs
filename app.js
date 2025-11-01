
const { createApp } = Vue;

createApp({
    data() {
        return {
            newTask: {
                taskName: '',
                category: '',
                importentDegree: 1
            },
            tasks: []
        }
    },
    computed: {
        unicCategories() {
            const cats = [];
            for (const t of this.tasks) {
                if (t.category && !cats.includes(t.category)) cats.push(t.category);
            }
            return cats;
        }
    },
    methods: {
        addTask() {
            if (this.newTask.taskName.trim() !== '' && this.newTask.category.trim() !== '') {
                this.tasks.push({ ...this.newTask });
                this.newTask.category = '';
                this.newTask.taskName = '';
                this.newTask.importentDegree = 1;
            }
        },
        tasksByCategory(category) {
            return this.tasks.filter(t => t.category === category);
        },
        removeTask(task) {
            const i = this.tasks.indexOf(task);
            if (i !== -1) this.tasks.splice(i, 1);
        }
    }
}).mount('#app');