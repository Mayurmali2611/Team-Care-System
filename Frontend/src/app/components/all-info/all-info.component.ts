import { Component } from '@angular/core';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-all-info',
  templateUrl: './all-info.component.html',
  styleUrls: ['./all-info.component.css']
})
export class AllInfoComponent {

constructor(private service : EmployeeService){}
    employees: any[] = [];


ngOnInit() :void{
  this.getAllEmployee();
}

  getAllEmployee(){

    this.service.getAllEmployee().subscribe(res =>{
          this.employees = res;



    })


  }

}
