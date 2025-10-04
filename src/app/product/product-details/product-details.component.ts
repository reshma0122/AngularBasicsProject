import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {
    productId: any = 0;
    productName: any;
    productPrice: any;
    productCompany: any;
    productType: any;

    constructor(private activedRoute :ActivatedRoute) {
        // Logic to fetch product details using the productId can be added here
      this.activedRoute.params.subscribe(
        p=>{
        this.productId = p['pid']; // pid should match with the path variable name given in app-routing.module.ts    
        console.log(this.productId);
        this.productName = p['pname'];
        this.productPrice = p['pprice'];  
      }
      )
      this.activedRoute.queryParams.subscribe(
        q=>{
          console.log(q);
          this.productCompany = q['company'];
          this.productType = q['type'];
        }
      )      ;
    }
}
