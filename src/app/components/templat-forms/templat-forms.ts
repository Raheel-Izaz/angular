import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-templat-forms',
  imports: [FormsModule],
  templateUrl: './templat-forms.html',
  styleUrl: './templat-forms.css',
})
export class TemplatForms {
  http = inject(HttpClient);
  url = "https://693ce20ab762a4f15c41b458.mockapi.io/";

  customerObj: any = {
    "name": '',
    "email": '',
    "phone": '',
    "city": ''
  }

  customerList: any[] = [];

  ngOnInit() {
    this.getCustomers()
  }



  getCustomers() {

    this.http.get<any[]>(this.url + "customers").subscribe(data => {
      this.customerList = data;
      console.log(this.customerList);
    })
  }

  saveCustomer() {

    this.http.post(this.url + "customers", this.customerObj).subscribe({
      next: (result) => {
        alert('User Added');
        this.customerList = [result, ...this.customerList];
        this.customerObj = {
          name: '',
          email: '',
          phone: '',
          city: ''
        };
      },
      error: (error) => {
        alert("Error - " + error)
      }
    })
  }
  deleteCustomer(id: number) {
    if (!confirm("Are you sure you want to delete this customer")) return;
      this.http.delete(`${this.url}/customers/${id}`).subscribe({
        next:() =>{
          this.customerList = this.customerList.filter(c=>c.id !== id)
        },
        error:(e)=>{
          alert('error deleting customer' + e.message)
          
        }
      })
  }

}
