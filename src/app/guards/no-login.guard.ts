import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';

import { isNullOrUndefined } from 'util';
import { map } from 'rxjs/operators';
import { AngularFireAuth } from '@angular/fire/auth';
import { AngularFirestoreDocument, AngularFirestore } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class NoLoginGuard implements CanActivate {

  private rol: Observable<any>;
  private rolDoc: AngularFirestoreDocument<any>;

  constructor( private afauth: AngularFireAuth, private router: Router, private afs: AngularFirestore) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> {
      return this.afauth.authState.pipe(map(auth => {
        if (isNullOrUndefined(auth)) {
          return true;
        } else {
          //console.log('este es el correo', auth.email);
          this.ObtenerRol(auth.email).subscribe(res => {
            //console.log('estos son los datos del correo', res);
            if (res === null) {
              // console.log('false', auth);
              return true;
            } else {
              if (res.rol === 'Cajero') {
                //  console.log('true', auth);
                //  console.log('datos', res);
                 this.router.navigate(['/home']);
                 return false;
                } else {
                // console.log('false', auth);
                return true;
              }
            }
          });
        }
      }));
    }
    ObtenerRol(email) {
      this.rolDoc = this.afs.doc(`RolesComedor/${email}`);
      return this.rol = this.rolDoc.snapshotChanges().pipe(map( action => {
        if (action.payload.exists === false) {
          return null;
        } else {
          const data = action.payload.data();
          return data;
        }
      }));
    }

  
}
