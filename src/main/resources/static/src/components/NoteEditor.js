export default {
  props: ['note'], // 接收要编辑的笔记（新建时为null）
  data() {
    return {
      title: '',
      content: ''
    };
  },
  mounted() {
    // 编辑时初始化表单
    if (this.note) {
      this.title = this.note.title;
      this.content = this.note.content;
    }
  },
  template: `
    <div class="container">
      <input 
        v-model="title" 
        placeholder="请输入笔记标题"
        style="font-size: 1.5rem; font-weight: bold; border: none; border-bottom: 1px solid #ddd; margin-top: 1rem;"
      />
      <textarea 
        v-model="content" 
        placeholder="请输入笔记内容..."
      ></textarea>
      <div style="text-align: right;">
        <button class="btn btn-primary" @click="$emit('save', { title, content })">
          {{ note ? '更新笔记' : '保存笔记' }}
        </button>
      </div>
    </div>
  `
};