import { Component, OnInit } from '@angular/core';
import { DataDbService } from '../services/data-db.service';
import { ComensalInterface } from '../models/Comensal.interface';
import { FormGroup, Validators, FormControl } from '@angular/forms';
import { ToastController, LoadingController } from '@ionic/angular';
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es-PE';
import {DatePipe} from '@angular/common';
import { AuthService } from '../services/auth.service';
import { AngularFireAuth } from '@angular/fire/auth';
import { Router } from '@angular/router';

import { LoginPage } from '../pages/login/login.page';
registerLocaleData(localeEs, 'es-PE');


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  providers: [DatePipe]
})
export class HomePage implements OnInit {
  rootPage: any = LoginPage;


  public dataComensal: ComensalInterface = {} ;
  public consultaForm: FormGroup;
  seleccionado;
  montoPagar = 0;
  ExisteDNI;
  ExistePago;
  fecha;
  semanaAdelantada;
  loading;
  public Pagados = [];

  totalPago = 0;
  constructor(public dataApi: DataDbService,
              private toastController: ToastController,
              private datePipe: DatePipe,
              private authService: AuthService,
              private afsAuth: AngularFireAuth,
              private router: Router,
              private loadingController: LoadingController) {
    this.consultaForm = this.createForm();
  }

  ngOnInit() {
    this.ListaPagados();
    this.ObtenerSemana();
  }

  createForm() {
    return new FormGroup({
      nombres: new FormControl(''),
      apellidos: new FormControl(''),
      dni: new FormControl('', [Validators.required, Validators.minLength(8), Validators.pattern('[0-9]*')]),
      cantDias: new FormControl(''),
      montoPagado: new FormControl(''),
      fechaPago: new FormControl(''),
      semana: new FormControl(''),
      carrera: new FormControl(''),
      anio: new FormControl('')
    });
  }

  get dni() { return this.consultaForm.get('dni'); }

  onResetForm(): void {
    this.consultaForm.reset();
  }

  ObtenerDato(dato) {
    this.dataComensal = {};
    // console.log(dato.target.value);
    if (dato.target.value.length === 8) {
      this.presentLoading('Buscado datos...');
      this.dataApi.ObtenerUnComensal(dato.target.value).subscribe(data => {
        if (data == null) {
          this.ExisteDNI = false;
          this.loading.dismiss();
        } else {
          this.dataComensal = data;
         // console.log(this.dataComensal);
          this.ExisteDNI = true;
          this.ObtenerDatoPAGO(data.dni);
          this.loading.dismiss();
        }
      });
    } else if (dato.target.value.length < 8) {
      console.log('longitud', dato.target.value.length);
      this.deseleccion();
      this.montoPagar = 0;
    }
  }

  ObtenerDatoPAGO(dato) {
   // console.log(dato,this.semanaAdelantada);
    this.dataApi.ObtenerPagoUnComensal(dato, this.semanaAdelantada, this.datePipe.transform(new Date(), 'yyyy')).subscribe(data => {
      console.log(this.datePipe.transform(new Date(), 'MMM dddd, yyyy HH:mm '));
      console.log(new Date(), 'yyyy');
      if (data == null) {
        this.ExistePago = false;
        console.log('false', this.dataComensal);
      } else {
        this.dataComensal = data;
        // console.log(this.dataComensal);
        this.ExistePago = true;
        console.log('datostrue', this.dataComensal);
      }
    });
  }

  // seleccion(numero) {
  //   this.deseleccion();
  //   switch (numero) {
  //     case 1: this.seleccionado = 1;
  //             if (this.dataComensal.tipo === 'Estudiante') {
  //               console.log(this.montoPagar, 'soles');
  //               this.montoPagar = 1.5; break;
  //             // tslint:disable-next-line: max-line-length
  //             }
  //             // tslint:disable-next-line: max-line-length
  //             if (this.dataComensal.tipo === 'Docente' || this.dataComensal.tipo === 'Administrativo' || this.dataComensal.tipo === 'Becado') {
  //               this.montoPagar = 5;
  //               console.log(this.montoPagar, 'soless');
  //               break;
  //             }
  //             break;
  //     case 2: this.seleccionado = 2;
  //             if (this.dataComensal.tipo === 'Estudiante') {
  //               this.montoPagar = 3;
  //               console.log(this.montoPagar, 'soles');
  //               break;
  //             // tslint:disable-next-line: max-line-length
  //             }
  //             // tslint:disable-next-line: max-line-length
  //             if (this.dataComensal.tipo === 'Docente' || this.dataComensal.tipo === 'Administrativo' || this.dataComensal.tipo === 'Becado') {
  //               this.montoPagar = 10;
  //               console.log(this.montoPagar, 'soless');
  //               break;
  //             }
  //             break;
  //     case 3: this.seleccionado = 3;
  //             if (this.dataComensal.tipo === 'Estudiante') {
  //             this.montoPagar = 4.5;
  //             console.log(this.montoPagar, 'soles');
  //             break;
  //             // tslint:disable-next-line: max-line-length
  //             }
  //             // tslint:disable-next-line: max-line-length
  //             if (this.dataComensal.tipo === 'Docente' || this.dataComensal.tipo === 'Administrativo' || this.dataComensal.tipo === 'Becado') {
  //               this.montoPagar = 15;
  //               console.log(this.montoPagar, 'soles');
  //               break;
  //             }
  //             break;
  //     case 4: this.seleccionado = 4;
  //             if (this.dataComensal.tipo === 'Estudiante') {
  //             this.montoPagar = 6;
  //             console.log(this.montoPagar, 'soles');
  //             break;
  //             // tslint:disable-next-line: max-line-length
  //             }
  //             // tslint:disable-next-line: max-line-length
  //             if (this.dataComensal.tipo === 'Docente' || this.dataComensal.tipo === 'Administrativo' || this.dataComensal.tipo === 'Becado') {
  //               this.montoPagar = 20;
  //               console.log(this.montoPagar, 'soles');
  //               break;
  //             }
  //             break;
  //     case 5: this.seleccionado = 5;
  //             if (this.dataComensal.tipo === 'Estudiante') {
  //             this.montoPagar = 7.5;
  //             console.log(this.montoPagar, 'soles');
  //             break;
  //             // tslint:disable-next-line: max-line-length
  //             }
  //             // tslint:disable-next-line: max-line-length
  //             if (this.dataComensal.tipo === 'Docente' || this.dataComensal.tipo === 'Administrativo' || this.dataComensal.tipo === 'Becado') {
  //               this.montoPagar = 25;
  //               console.log(this.montoPagar, 'soles');
  //               break;
  //             }
  //             break;
  //     // default: this.seleccionado = 5; break;
  //   }
  //   console.log(this.seleccionado, 'dias');
  // }

  seleccion(numero: number) {
    this.deseleccion();
    this.seleccionado = numero;
    if (this.dataComensal.tipo === 'Estudiante') {
      this.montoPagar = numero * 1.5;
      console.log('estudiante', this.dataComensal.tipo, this.montoPagar);
    } else if (this.dataComensal.tipo === 'Docente' || this.dataComensal.tipo === 'Administrativo' || this.dataComensal.tipo === 'Becado') {
      this.montoPagar = numero * 5;
      console.log('becado', this.dataComensal.tipo, this.montoPagar);
    }
  }

  deseleccion() {
    this.seleccionado = 0;
  }

  guardarDatos() {
    const fechaActual = new Date();
    this.consultaForm.value.nombres = this.dataComensal.nombres;
    this.consultaForm.value.apellidos = this.dataComensal.apellidos;
    this.consultaForm.value.dni = this.dataComensal.dni;
    this.consultaForm.value.cantDias = this.seleccionado;
    this.consultaForm.value.montoPagado = this.montoPagar;
    this.consultaForm.value.fechaPago = fechaActual;
    this.consultaForm.value.semana = this.semanaAdelantada;
    this.consultaForm.value.carrera = this.dataComensal.carrera;
    this.consultaForm.value.tipo = this.dataComensal.tipo;
    this.consultaForm.value.anio = this.datePipe.transform(new Date(), 'yyyy') ;
    console.log(this.consultaForm.value, this.consultaForm.valid);
    if (this.consultaForm.valid) {
      if (this.seleccionado < 1) {
        this.presentToastError('Por favor seleccione al menos un dia');
      } else {
        this.dataApi.GuardarPagoComensal(this.consultaForm.value);
        this.onResetForm();
        this.dataComensal = {};
        this.seleccionado = 0;
        this.montoPagar = 0;
        this.ExisteDNI = false;
        this.presentToastCorrecto('Se guardaron los datos');
      }
    } else {
      this.presentToastError('Por favor complete todos los campos para confirmar');
    }
  }

  ListaPagados() {
    this.dataApi.ObtenerListaPagados().subscribe(datos => {
      if ( datos.length > 0) {
        this.Pagados = datos;
        this.totalPago = 0;
        this.sacarTotal(datos);
      }
    });
  }

  sacarTotal(lista) {
    console.log(lista);
    lista.forEach(element => {
      console.log(element.montoPagado);
      this.totalPago +=  element.montoPagado;
      console.log(this.totalPago);
    });
  }

  ObtenerSemana() {
    //  this.fecha = this.datePipe.transform(new Date(), 'ww') // semana actual:
   this.fecha = new Date(); // obtiene la fecha exacta
   // console.log('semana', this.fecha);
   this.fecha.setHours(this.fecha.getHours() + 168); // aumenta 7 dias a la fecha exacta 7 * 24 =168
   this.semanaAdelantada = this.datePipe.transform(this.fecha, 'ww'); // transforma fecha aumentada en numero de semanas por anio
   // console.log('una semana mas', this.semanaAdelantada);
  }

  async presentToastError(mensaje) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      color: 'danger',
      position: 'bottom',
      buttons: [
        {
          side: 'start',
          icon: 'alert-circle',
          text: 'Alerta',
          handler: () => {
           // console.log('Favorite clicked');
          }
        }, {
          text: 'Ok',
          role: 'cancel',
          handler: () => {
            // console.log('Cancel clicked');
          }
        }
      ]
    });
    toast.present();
  }

  async presentToastCorrecto(mensaje) {
    const toast = await this.toastController.create({
      message: mensaje,
      duration: 3000,
      color: 'success',
      position: 'bottom',
      buttons: [
        {
          side: 'start',
          icon: 'checkmark-circle',
          text: 'Correcto',
          handler: () => {
           // console.log('Favorite clicked');
          }
        }, {
          text: 'Ok',
          role: 'cancel',
          handler: () => {
            // console.log('Cancel clicked');
          }
        }
      ]
    });
    toast.present();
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

  cerrarSesion() {
    // console.log('logeado!');
    this.authService.logoutUser();
    this.router.navigateByUrl('/login');
  }

}
