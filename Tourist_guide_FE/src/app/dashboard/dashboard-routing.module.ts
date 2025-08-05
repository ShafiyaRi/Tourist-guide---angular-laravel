import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { UsersComponent } from './users/users.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: UsersComponent },
      // { path: '', component: RoomsComponent },
      // { path: 'settings', component: SettingsComponent },
      // { path: 'booking-details', component: BookingDetailsComponent },
    ],
  },
];
@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
    exports: [RouterModule,]
})
export class DashboardRoutingModule {}
