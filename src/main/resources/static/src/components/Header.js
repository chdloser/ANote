export default {
  template: `
    <header style="background: white; padding: 1rem; box-shadow: 0 2px 4px #eee;">
      <div class="container">
        <h1 style="display: inline-block; margin: 0;">笔记管理</h1>
        <div style="float: right;">
          <button class="btn btn-primary" @click="$router.push('/new')">
            + 新建笔记
          </button>
        </div>
      </div>
    </header>
  `
};