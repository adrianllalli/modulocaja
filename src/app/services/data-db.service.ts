import { Injectable } from '@angular/core';

import { AngularFirestore, AngularFirestoreCollection, AngularFirestoreDocument } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { ComensalInterface } from '../models/Comensal.interface';
import { map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class DataDbService {
  private ComensalesCollection: AngularFirestoreCollection<ComensalInterface>;
  private ComensalDoc: AngularFirestoreDocument<ComensalInterface>;
  private Comensal: Observable<ComensalInterface>;
  private Comensales: Observable<ComensalInterface[]>;

  semana: any = {};
  sede;
  constructor(private afs: AngularFirestore) {
   }

  ObtenerUnComensal(dni: string) {
    this.ComensalDoc = this.afs.doc<ComensalInterface>(`ComedorComensales/${dni}`);
    return this.Comensal = this.ComensalDoc.snapshotChanges().pipe(map(action => {
      if (action.payload.exists === false) {
        return null;
      } else {
        const data = action.payload.data() as ComensalInterface;
        data.id = action.payload.id;
        return data;
      }
    }));
  }

  ObtenerPagoUnComensal(dni: string, semana, anio) {
    console.log('CONSULTA', dni + semana);
    this.ComensalDoc = this.afs.doc<ComensalInterface>(`PagosComensales/${dni + semana + anio}`);
    return this.Comensal = this.ComensalDoc.snapshotChanges().pipe(map(action => {
      if (action.payload.exists === false) {
        return null;
      } else {
        const data = action.payload.data() as ComensalInterface;
        data.id = action.payload.id;
        return data;
      }
    }));
  }

  GuardarPagoComensal(Comensal: ComensalInterface): void {
    // this.afs.collection('PagosComensales').add(Comensal);
    this.afs.collection('PagosComensales').doc(Comensal.dni + Comensal.semana + Comensal.anio).set(Comensal);
    this.GuardarDiasConsumo(Comensal);
  }

  GuardarDiasConsumo(Comensal: any): void {
    switch (Comensal.carrera) {
      case 'ingeniería de sistemas': this.sede = 'Ccoyahuacho'; break;
      case 'administración de empresas': this.sede = 'Ccoyahuacho'; break;
      case 'contabilidad': this.sede = 'Ccoyahuacho'; break;
      case 'educación primaria intercultural': this.sede = 'Ccoyahuacho'; break;
      case 'ingeniería agroindustrial': this.sede = 'Santa Rosa'; break;
      case 'ingeniería ambiental': this.sede = 'Santa Rosa'; break;
    }
    switch (Comensal.cantDias) {
      case 1:
      this.semana = {
        lunes: {
          lunes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        martes: {
          martes: false,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        miercoles: {
          miercoles: false,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        jueves: {
          jueves: false,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        viernes: {
          viernes: false,
          desayuno: this.sede,
          almuerzo: this.sede
        }
      };
      break;
      case 2:
      this.semana = {
        lunes: {
          lunes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        martes: {
          martes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        miercoles: {
          miercoles: false,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        jueves: {
          jueves: false,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        viernes: {
          viernes: false,
          desayuno: this.sede,
          almuerzo: this.sede
        }
      };
      break;
      case 3:
      this.semana = {
        lunes: {
          lunes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        martes: {
          martes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        miercoles: {
          miercoles: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        jueves: {
          jueves: false,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        viernes: {
          viernes: false,
          desayuno: this.sede,
          almuerzo: this.sede
        }
      };
      break;
      case 4:
      this.semana = {
        lunes: {
          lunes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        martes: {
          martes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        miercoles: {
          miercoles: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        jueves: {
          jueves: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        viernes: {
          viernes: false,
          desayuno: this.sede,
          almuerzo: this.sede
        }
      };
      break;
      case 5:
      this.semana = {
        lunes: {
          lunes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        martes: {
          martes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        miercoles: {
          miercoles: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        jueves: {
          jueves: true,
          desayuno: this.sede,
          almuerzo: this.sede
        },
        viernes: {
          viernes: true,
          desayuno: this.sede,
          almuerzo: this.sede
        }
      };
      break;
    }
    // this.afs.collection('PagosComensales').add(Comensal);
    Comensal.datossemana = this.semana;
    this.afs.collection('DiasConsumoComensal').doc(Comensal.dni + Comensal.semana + Comensal.anio).set(Comensal);
  }



  ObtenerListaPagados() {
    // tslint:disable-next-line: max-line-length
    this.ComensalesCollection = this.afs.collection<ComensalInterface>('PagosComensales', ref => ref.orderBy('fechaPago', 'desc').limit(10));
    return this.Comensales = this.ComensalesCollection.snapshotChanges()
      .pipe(map(changes => {
        return changes.map(action => {
          const data = action.payload.doc.data() as ComensalInterface;
          data.id = action.payload.doc.id;
          return data;
        });
      }));
  }
}
