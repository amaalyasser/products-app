import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Global {

  constructor(private http : HttpClient){

  }

  getPosts():Observable<any>{
    return this.http.get("https://dummyjson.com/products")
  }

  getSinglePost(id : any):Observable<any>{
    return this.http.get(`https://dummyjson.com/products/${id}`)
  }

//   all products ==> https://dummyjson.com/products
//  single product ==>  https://dummyjson.com/products/6

login(body:any):Observable<any>{
  return this.http.post('https://full.faedg.com/public/api/client/customer_login' , body )
}

  
}



// all products with search input
// single product ==> images , name , out/in stock , category , price , reviews(name , comment) , sku