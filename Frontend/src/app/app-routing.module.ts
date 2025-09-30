import { NgModule, Component } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { LoginComponent } from './components/login/login.component';
import { registerLocaleData } from '@angular/common';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { UpdateEmployeeComponent } from './components/update-employee/update-employee.component';
import { AllInfoComponent } from './components/all-info/all-info.component';
import { AuthguardGuard } from './authguard.guard';

const routes: Routes = [
  {
    path : "",component : WelcomeComponent
  },
  {
    path : "login", component : LoginComponent
  },
  {
    path : "register" , component : RegisterComponent
  },
  {
    path : "dashboard" , component : DashboardComponent ,
    canActivate: [AuthguardGuard]

  },
  {
    path : "update" , component : UpdateEmployeeComponent,
    canActivate: [AuthguardGuard]
  }
  ,
  {
    path : "welcome" , component : WelcomeComponent
  },
  {
    path : "all-info" , component : AllInfoComponent,
    canActivate: [AuthguardGuard]
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
