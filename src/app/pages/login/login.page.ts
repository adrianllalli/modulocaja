import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LoadingController } from '@ionic/angular';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  LoginForm: FormGroup;
  mensaje;
  loading;
  // tslint:disable-next-line:max-line-length
  emailPattern: any = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  constructor(private router: Router, private authService: AuthService, private loadingController: LoadingController) {
    this.LoginForm = this.createFormGroup(); }
  ngOnInit() {
  }
  createFormGroup() {
    return new FormGroup({
      email: new FormControl('', [Validators.required, Validators.minLength(8), Validators.pattern(this.emailPattern)]),
      password: new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(16)])
    });
  }

  get email() { return this.LoginForm.get('email'); }
  get password() { return this.LoginForm.get('password'); }

  onResetForm() {
    this.LoginForm.reset();
  }

  onLogin() {
    if (this.LoginForm.valid) {
      this.presentLoading('Iniciando');
      this.authService.loginEmailUser(this.LoginForm.value.email, this.LoginForm.value.password).then( res => {
        this.onResetForm();
        this.router.navigate(['/home']);
        this.loading.dismiss();
      }).catch( err => (this.mensaje = 'Correo o contraseña incorrecto.'));
    } else {
      this.mensaje = 'Complete los datos de forma correcta';
    }
  }

  async presentLoading(mensaje) {
    this.loading = await this.loadingController.create({
      message: mensaje,
      spinner: 'crescent',
      cssClass: 'loading',
      duration: 3000
    });
    await this.loading.present();
  }

}

