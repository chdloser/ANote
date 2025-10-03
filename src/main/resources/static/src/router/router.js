import NoteList from '../pages/NoteList.js';
import NoteDetail from '../pages/NoteDetail.js';

export const routes = [
  { path: '/', component: NoteList },
  { path: '/new', component: NoteDetail },
  { path: '/edit/:id', component: NoteDetail }
];

export const createAppRouter = () => {
  return VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes
  });
};