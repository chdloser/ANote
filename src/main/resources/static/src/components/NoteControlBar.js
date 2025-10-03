export default {
  template: `
    <div style="padding: 1rem; border-top: 1px solid #eee;">
      <input 
        type="text" 
        placeholder="搜索笔记..." 
        v-model="searchQuery" 
        style="padding: 0.5rem; width: calc(100% - 2rem); margin-right: 1rem;"
      />
      <button 
        class="btn btn-primary" 
        @click="searchNotes"
        style="padding: 0.5rem 1rem;"
      >
        搜索
      </button>
    </div>
  `,
  data() {
    return {
      searchQuery: ''
    };
  },
  methods: {
    searchNotes() {
      this.$emit('search', this.searchQuery);
    }
  }
};
