import { Routes } from '@angular/router';
import { SintroComponent } from './sintro/sintro.component';
import { LoginComponent } from './student/login/login.component';
import { RegisterComponent } from './student/register/register.component';
import { StaffLoginComponent } from './staff/login/login.component';
import { StaffRegisterComponent } from './staff/register/register.component';
import { LayoutComponent } from './student/student-dashboard/layout/layout.component';
import { ProfileComponent } from './student/student-dashboard/student-pages/profile/profile.component';
import { MyinstituteComponent } from './student/student-dashboard/student-pages/myinstitute/myinstitute.component';
import { MessageComponent } from './student/student-dashboard/student-pages/message/message.component';
import { AttadanceComponent } from './student/student-dashboard/student-pages/attadance/attadance.component';
import { TimetableComponent } from './student/student-dashboard/student-pages/timetable/timetable.component';
import { FeepayComponent } from './student/student-dashboard/student-pages/feepay/feepay.component';

export const routes: Routes = [
  { path: '', redirectTo: 'sintro', pathMatch: 'full' },
  { path: 'sintro', component: SintroComponent },

  {
    path: 'student',
    children: [
      { path: 'register', component: RegisterComponent },
      { path: 'login', component: LoginComponent },
      {
        path: 'student-dashboard',
        component: LayoutComponent,
        children: [
          { path: 'profile', component: ProfileComponent },
          { path: 'myinstitute', component: MyinstituteComponent },
          { path: 'message', component: MessageComponent },
          { path: 'attadance', component: AttadanceComponent },
          {path: 'timetable', component: TimetableComponent},
          {path: 'feepay', component: FeepayComponent},
           { path: '', redirectTo: 'profile', pathMatch: 'full' }
        ]
      }
    ]
  },

  {
    path: 'staff',
    children: [
      { path: 'register', component: StaffRegisterComponent },
      { path: 'login', component: StaffLoginComponent }
    ]
  }
];
