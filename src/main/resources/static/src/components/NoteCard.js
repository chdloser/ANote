export default {
  props: ['note'],
  template: `
    <div style="background: white; border-radius: 8px; padding: 1rem; margin-bottom: 1rem; box-shadow: 0 1px 3px #eee;">
      <h3 style="margin-top: 0; color: #333;">{{ note.title }}</h3>
      <p style="color: #666; margin: 0.5rem 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
        {{ note.content }}
      </p>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; color: #999; font-size: 0.8rem;">
        <span>{{ formatDate(note.updateTime) }}</span>
        <div>
          <button class="btn btn-primary" style="margin-right: 0.5rem;" @click="$emit('edit', note.id)">
            编辑
          </button>
          <button class="btn btn-danger" @click="$emit('delete', note.id)">
            删除
          </button>
        </div>
      </div>
    </div>
  `,
  methods: {
    formatDate(time) {
      return new Date(time).toLocaleString();
    }
  }
};