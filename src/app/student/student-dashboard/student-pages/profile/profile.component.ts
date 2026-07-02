import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  today = new Date();

  student = {
    name: 'Abishek',
    department: 'B.E Computer Science Engineering',
    college: 'Trichy, Thuraiyur, Kannanur',
    regNo: '811023104001',
    year: '3rd Year',
    cgpa: '8.4',
    section: 'A',
    semester: '6th Sem',
    photo: ''
  };
}
