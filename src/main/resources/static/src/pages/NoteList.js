import Header from '../components/Header.js';
import NoteCard from '../components/NoteCard.js';
import NoteControlBar from '../components/NoteControlBar.js';
import { noteApi } from '../api/noteApi.js';
import { Notification } from '../components/Notification.js';

export default {
  components: { Header, NoteCard, NoteControlBar },
  data() {
    return {
      notes: [],
      loading: true,
      allNotes: [] // 用于存储所有笔记的副本
    };
  },
  mounted() {
    this.loadNotes();
  },
  methods: {
    async loadNotes() {
      try {
        this.loading = true;
        const notes = await noteApi.getList();
        this.notes = notes;
        this.allNotes = notes; // 初始化所有笔记
      } catch (err) {
        Notification.show('加载笔记失败：' + err.message);
      } finally {
        this.loading = false;
      }
    },
    goToEdit(id) {
      this.$router.push(`/edit/${id}`);
    },
    async deleteNote(id) {
      if (confirm('确定要删除这条笔记吗？')) {
        try {
          await noteApi.delete(id);
          this.loadNotes(); // 重新加载列表
        } catch (err) {
          Notification.show('删除失败：' + err.message);
        }
      }
    },
    searchNotes(query) {
      this.notes = this.allNotes.filter(note => note.title.includes(query) || note.content.includes(query));
    }
  },
  template: `
    <div>
      <Header />
      <div class="container">
        <h2>
          我的笔记
        </h2>
        
        <!-- 加载状态 -->
        <div v-if="loading">加载中...</div>
        
        <!-- 空状态 -->
        <div v-else-if="notes.length === 0" style="text-align: center; margin: 2rem 0;">
          <img src="../../static/images/empty-notes.png" alt="暂无笔记" style="max-width: 200px; opacity: 0.5;" />
          <p style="margin-top: 1rem; color: #999;">还没有笔记，点击"新建笔记"开始记录吧~</p>
        </div>
        
        <!-- 笔记列表 -->
        <div v-else>
          <NoteCard 
            v-for="note in notes" 
            :key="note.id" 
            :note="note"
            @edit="goToEdit"
            @delete="deleteNote"
          />
        </div>
      </div>
      
      <!-- 控制栏 -->
      <NoteControlBar @search="searchNotes" />
    </div>
  `
};