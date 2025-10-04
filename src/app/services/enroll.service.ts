import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EnrollService {

  constructor() { }

  onEnrollCommon(tile : any) {
    alert(`You have enrolled for ${tile} course`);
  }
}
