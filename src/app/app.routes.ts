import { Routes } from '@angular/router';
import { AddPage } from './pages/add-page/add-page';
import { EditPage } from './pages/edit-page/edit-page';
import { ViewStory } from './view-story/view-story';
import { Register } from './users/register/register';
import { Login } from './users/login/login';
export const routes: Routes = [
  { path: '', component: ViewStory },
  { path: 'add-story', component: AddPage },
  { path: 'edit/:id', component: EditPage },
  { path: 'stories', component: ViewStory },
{ path: 'register', component: Register },
  { path: 'login', component: Login },
];
