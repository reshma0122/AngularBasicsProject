import { Component, OnInit } from '@angular/core';
import { from, of, map, filter, interval, Observable, Subscription, Subscriber, Subject } from 'rxjs';

@Component({
  selector: 'app-observables',
  templateUrl: './observables.component.html',
  styleUrls: ['./observables.component.css']
})
export class ObservablesComponent implements OnInit {
  // a1 = [1, 2, 3, 4, 5, 6];
  // a2 = [98, 77, 55, 88, 99];

  // observable1 = of(this.a1, this.a2);
  // observable2 = from(this.a1);
  // //fins square of all num
  // squaredObservables = this.observable2.pipe(
  //   map((obj) => {
  //     return obj * obj;
  //   })
  // );

  // number$=from([1,2,3,4,5,6,7,8,9,10]);

  // even$=this.number$.pipe(filter((n)=>{
  //   return n%2==0;
  // }));

  // //square the set of num and print the value that are greater than 40

  // marks$=from([3,6,1,9,2,7]);

  // reuslt$=this.marks$.pipe(map((data) =>{ return data*data }), filter((data) => {return data>40 }));

  // diplayResult(){
  //   this.reuslt$.subscribe((res) => console.log(res));
  // }


  // //How to Unsubscribe the observable
  // //interval-createon observable that emits sequantial number for every specified interval of time.
  // //Cunter
  // //to stop subscription
  // id:any;

  // count$=interval(1000);
  // time=0;
  // start(){
  //   this.id=this.count$.subscribe((cnt) => {
  //     this.time=cnt;
  //   })
  // }

  // stop(){
  //   this.id.unsubscribe();
  // }

  // displayEvenObservable(){
  //   this.even$.subscribe((data)=>console.log(data));
  // }


  // displaySquareObservables() {
  //   this.squaredObservables.subscribe((data) => console.log(data));
  // }

  // display() {
  //   this.observable1.subscribe(x => console.log(x), (err) => console.log(err));
  //   this.observable2.subscribe(x => console.log(x), (err) => console.log(err));
  // }


  myobservable$= new Observable(observer => {
    observer.next(5);
    observer.next(10);
    observer.next(15);
    throw new Error("Come error occured");
    observer.next(20);
    observer.complete();
  })

  intervalObservable$=interval(1000);
  mySubscription$!:Subscription;
  mySubject$= new Subject();
  name$=from(['Komal','Ramesh']);
  student={id:1,name:"ayush"};
  no$!:Observable<any>;  

  ngOnInit():void{
    this.no$=of([1,2,3,4,5,6]);
  }

  constructor(){
//     errorMessage:String;

// //  this.myobservable$.subscribe(v => console.log(v));
//     this.myobservable$.subscribe({
//       next:v=>console.log(v),
//       complete:() => console.log("obervable values done"),
//       error:errorMessage => console.log("Come error occured")
//     });
    // this.intervalObservable$.subscribe(x => console.log(x));
    // this.intervalObservable$.subscribe(x => console.log("A: " +x));
    // this.intervalObservable$.subscribe(x => console.log("B: " +x));

    //stop subscription

    // this.mySubscription$=this.intervalObservable$.subscribe(x => console.log("A: " +x));
    // this.intervalObservable$.subscribe(x => console.log("B: " +x));
    this.mySubject$.subscribe(x => console.log("Subject :A "+ x));
    this.mySubject$.next(10);
    this.mySubject$.next(20);

    this.mySubject$.subscribe(x => console.log("Subject :B "+ x));
    this.mySubject$.next(30);
    this.mySubject$.next(40);


  }

  unsubscribe(){
    this.mySubscription$.unsubscribe();
  }
}
