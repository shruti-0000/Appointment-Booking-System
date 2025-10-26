// import { Component } from '@angular/core';
// import { RouterLink, RouterLinkActive } from '@angular/router';
// import { NgIf } from '@angular/common'; // ✅ import NgIf

// @Component({
//   selector: 'app-doctor-staff-sidebar',
//   standalone: true,
//   imports: [RouterLink, RouterLinkActive, NgIf], // ✅ include NgIf here
//   templateUrl: './doctor-staff-sidebar.component.html',
//   styleUrls: ['./doctor-staff-sidebar.component.css']
// })
// export class DoctorStaffSidebarComponent {
//   sidebarOpen = false;

//   toggleSidebar() {
//     this.sidebarOpen = !this.sidebarOpen;
//   }

//   closeSidebar() {
//     this.sidebarOpen = false;
//   }
// }
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-doctor-staff-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf],
  template: `
    <!-- Your component's HTML goes here -->
    <div class="sidebar" [class.open]="sidebarOpen">
      <!-- Your sidebar content -->
      <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
      <a routerLink="/patients" routerLinkActive="active">Patients</a>
      <button (click)="closeSidebar()">Close</button>
    </div>
  `,
  styles: [`
    /* Your component's CSS goes here */
    .sidebar {
      position: fixed;
      top: 0;
      left: -250px;
      width: 250px;
      height: 100%;
      background-color: #333;
      padding-top: 60px;
      transition: all 0.3s ease;
    }
    .sidebar.open {
      left: 0;
    }
    .sidebar a {
      padding: 15px;
      text-decoration: none;
      font-size: 18px;
      color: white;
      display: block;
    }
  `]
})
export class DoctorStaffSidebarComponent {
  sidebarOpen = false;

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar() {
    this.sidebarOpen = false;
  }
}
