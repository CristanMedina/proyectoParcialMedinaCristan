import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
    user: string = '';
    password: string = '';

    userError: boolean = false;
    passwordError: boolean = false;

    constructor(private router: Router) {}

    onLogin() {
        this.userError = this.user.trim() === '';
        this.passwordError = this.password.trim() === '';

        if (!this.userError && !this.passwordError) {
            this.router.navigate(['/home']);
        }
    }
}
