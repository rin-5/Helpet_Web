import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'articles',
    loadComponent: () => import('./pages/articles/articles').then((m) => m.Articles),
  },
  {
    path: 'articles/view/:id',
    loadComponent: () =>
      import('./pages/articles/article-detailed/article-detailed').then((m) => m.ArticleDetailed),
  },
  {
    path: 'forum',
    loadComponent: () => import('./pages/forum/forum').then((m) => m.Forum),
  },
  {
    path: 'my-forum',
    loadComponent: () => import('./pages/my-forum/my-forum').then((m) => m.MyForum),
  },
  {
    path: 'post/:id',
    loadComponent: () => import('./pages/forum/post-view/post-view').then((m) => m.PostView),
  },
  {
    path: 'map',
    loadComponent: () => import('./pages/map/map').then((m) => m.MapComponent),
  },
  {
    path: 'user',
    loadComponent: () => import('./pages/user/user').then((m) => m.User),
  },
  {
    path: 'sign-up',
    loadComponent: () => import('./pages/sign-up/sign-up').then((m) => m.SignUp),
  },
  {
    path: 'sign-in',
    loadComponent: () => import('./pages/sign-in/sign-in').then((m) => m.SignIn),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
