import Header from '../components/Header.js';
import NoteEditor from '../components/NoteEditor.js';
import { noteApi } from '../api/noteApi.js';
import { Notification } from '../components/Notification.js';

export default {
  components: { Header, NoteEditor },
  data() {
    return {
      currentNote: null,
      loading: true
    };
  },
  async mounted() {
    const noteId = this.$route.params.id;
    if (noteId && noteId !== 'new') {
      // 编辑已有笔记
      try {
        this.currentNote = await noteApi.getById(noteId);
      } catch (err) {
        Notification.show('加载笔记失败：' + err.message);
        this.$router.push('/');
      } finally {
        this.loading = false;
      }
    } else {
      // 新建笔记
      this.loading = false;
    }
  },
  methods: {
    async handleSave(noteData) {
      try {
        if (this.currentNote) {
          // 更新笔记
          await noteApi.update(this.currentNote.id, noteData);
        } else {
          // 新建笔记
          await noteApi.create(noteData);
        }
        this.$router.push('/'); // 保存后返回列表页
      } catch (err) {
        Notification.show('保存失败：' + err.message);
      }
    },
    goBack() {
      this.$router.push('/');
    }
  },
  template: `
    <div>
      <Header />
      <div v-if="!loading">
        <h2 class="container">
          {{ currentNote ? '编辑笔记' : '新建笔记' }}
        </h2>
        <button class="btn btn-secondary" @click="goBack" style="margin-bottom: 1rem;">
          返回列表
        </button>
        <NoteEditor 
          :note="currentNote" 
          @save="handleSave"
        />
      </div>
      <div v-else class="container">加载中...</div>
    </div>
  `
};