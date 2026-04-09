import { Routes } from '@angular/router';

import { AuthGuard } from './auth.guard';
import { LoginComponent } from './components/login.component';
import { UploadComponent } from './components/upload.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'upload', component: UploadComponent, canActivate: [AuthGuard] }
];