import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';

import { map } from 'rxjs/operators';
import { isNullOrUndefined } from 'util';

import { AuthService } from '../services/auth.service';
import { AngularFireAuth } from '@angular/fire/auth';
import { AngularFirestoreDocument, AngularFirestore } from '@angular/fire/firestore';


@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  variableg;
  constructor(
    private authService: AuthService,
    private router: Router,
    private afauth: AngularFireAuth,
    private afs: AngularFirestore){
      
    }

    private rol: Observable<any>;
    private rolDoc: AngularFirestoreDocument<any>;


  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
      return this.afauth.authState.pipe(map(auth => {
        if (isNullOrUndefined(auth)) {
          //window.alert('Usuario no autorizado ');
          this.router.navigate(['/login']);
          return false;
        } else {
          const correo = auth.email;
          //console.log('este es el correo', correo);
          this.probar(correo).subscribe(res => {
            //console.log('resultado de subscribe', res);
            if (res === false) {
              //window.alert('Usuario no autorizado');
              this.router.navigate(['/login']);
              this.afauth.auth.signOut();
              this.variableg = false;
            } else {
              this.router.navigate(['']);
              this.variableg = true;
            }
          });
          return this.variableg;
        }
      }));
    }
  probar(correo) {
    this.rolDoc = this.afs.doc(`RolesComedor/${correo}`);
    return this.rol = this.rolDoc.snapshotChanges().pipe(map( action => {
      //console.log('resultado de consulta', action);
      if (action.payload.exists === false) {
        //console.log('el correo no tiene rol ', );
        // this.router.navigate(['/login']);
        return false;
      } else {
        const data = action.payload.data();

        if (data.rol === 'Cajero') {
          //console.log('el correo tiene rol cajero');
          return true;
        } else {
          // this.router.navigate(['/login']);
          return false;
        }
      }

    }));
  }
}
