import { Component, signal } from '@angular/core';
import {FormsModule, FormControl, ReactiveFormsModule, Validators, FormGroup, FormBuilder} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-auth-form',
  standalone: true,
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, FormsModule, ReactiveFormsModule, MatIconModule, MatButtonModule],
  templateUrl: './auth-form.html',
  styleUrl: './auth-form.scss'
})
export class AuthForm {
hidePassword = true;
hideConfirmPassword = true;
  authForm : FormGroup;

  constructor(private fb : FormBuilder){
    this.authForm = this.fb.group({
      email : ['', [Validators.required, Validators.email]],
      password : ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword : ['', [Validators.required, Validators.minLength(6)]],
    },   { validators: this.passwordsMatchValidator }
);
  }

  passwordsMatchValidator(form: FormGroup) {
  const password = form.get('password')?.value;
  const confirmPassword = form.get('confirmPassword')?.value;
  return password === confirmPassword ? null : { passwordMismatch: true };
}

   onSubmit() {
    if (this.authForm.valid) {
      console.log(this.authForm.value);
    }
  }
}
