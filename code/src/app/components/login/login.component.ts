import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RoleService } from '../../services/role.service';
import { User, UserRole } from '../../models';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  selectedRole: UserRole = 'CUSTOMER';
  userId: number = 1;
  userName: string = 'John Doe';
  userEmail: string = 'john@example.com';
  errorMessage: string = '';

  constructor(
    private roleService: RoleService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // If already logged in, redirect
    if (this.roleService.isLoggedIn()) {
      this.redirectByRole();
    }
  }

  selectRole(role: UserRole): void {
    this.selectedRole = role;
  }

  login(): void {
    if (!this.userName || !this.userEmail) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    const user: User = {
      id: this.userId,
      name: this.userName,
      email: this.userEmail,
      role: this.selectedRole
    };

    this.roleService.setUser(user);
    this.redirectByRole();
  }

  private redirectByRole(): void {
    const role = this.roleService.getRole();
    if (role === 'STAFF') {
      this.router.navigate(['/films/manage']);
    } else {
      this.router.navigate(['/films']);
    }
  }
}
