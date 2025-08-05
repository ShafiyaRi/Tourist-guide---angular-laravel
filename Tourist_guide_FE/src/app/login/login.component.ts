import { Component } from '@angular/core';
import {
  
  FormGroup,
  FormControl,
  Validators,
} from '@angular/forms';



@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  
})
export class LoginComponent {
  loginForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required]),
    password: new FormControl(null, [Validators.required]),
  });
  constructor() {}
  ngOnInit() {}

  OnLogin() {
 
  }
}
