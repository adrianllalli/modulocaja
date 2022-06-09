import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/auth';
import { auth } from 'firebase/app';
import { AngularFirestore, AngularFirestoreDocument } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  public isLogged: any = false;

  constructor(
    private afsAuth: AngularFireAuth, 
    private afs: AngularFirestore) {
     // afsAuth.authState.subscribe(user => (this.isLogged = user));
     }

  loginEmailUser(email: string, pass: string) {
  return new Promise((resolve, reject) => {
    this.afsAuth.auth.signInWithEmailAndPassword(email, pass)
      .then(userData => resolve(userData),
      err => reject(err));
  });
  }

  logoutUser() {
    return this.afsAuth.auth.signOut();
  }



  
}
