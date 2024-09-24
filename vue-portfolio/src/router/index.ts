import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CollapseView from '../views/CollapseView.vue'
import ColorSelectorView from '../views/ColorSelectorView.vue'
import RichEditorView from '../views/RichEditorView.vue'
import TableView from '../views/TableView.vue'
import FileInputView from '../views/FileInputView.vue'
import DropSearchAddView from '../views/DropSearchAddView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/collapses',
      name: 'collapses',
      component: CollapseView
    },
    {
      path: '/color-selector',
      name: 'colorSelector',
      component: ColorSelectorView
    },
    {
      path: '/rich-editor',
      name: 'richEditor',
      component: RichEditorView
    },
    {
      path: '/file-input',
      name: 'fileInput',
      component: FileInputView
    },
    {
      path: '/drop-search-add',
      name: 'dropSearchAdd',
      component: DropSearchAddView
    },
    {
      path: '/table',
      name: 'table',
      component: TableView
    }
  ]
})

export default router
