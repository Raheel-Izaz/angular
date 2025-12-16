import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-user',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-user.html',
  styleUrl: './reactive-user.css',
})
export class ReactiveUser {


  customerForm : FormGroup = new FormGroup({
    id:new FormControl(0),
    name:new FormControl(''),
    email:new FormControl(''),
    phone:new FormControl(''),
    city:new FormControl(''),
  })


  http = inject(HttpClient);
  url = "https://693d3db6f55f1be7930242d1.mockapi.io/customers";

  customerList: any[] = [];

  ngOnInit(){
  this.getCustomers()  
  }
  getCustomers() {

    this.http.get<any[]>(this.url).subscribe(data => {
      this.customerList = data;
      console.log(this.customerList);
    })
  }

  saveCustomer(){
    const formValue =  this.customerForm.value;
    this.http.post(this.url, formValue).subscribe({
      next: (result) => {
        alert('User Added');
        this.getCustomers()
      },
      error: (error) => {
        alert("Error - " + error)
      }
    })
  }

}
