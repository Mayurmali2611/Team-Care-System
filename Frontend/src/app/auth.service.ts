import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = false;

  constructor() {
    this.loggedIn = !!localStorage.getItem('user');
  }

  isLoggedIn(): boolean {
    return this.loggedIn;
  }

  login(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
    this.loggedIn = true;
  }

  logout() {
    localStorage.removeItem('user');
    this.loggedIn = false;
  }
}
