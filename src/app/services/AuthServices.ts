import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthServices {
  private loggedIn = signal<boolean>(false);
  readonly IsLoggedIn = this.loggedIn.asReadonly();

  login() {
    this.loggedIn.set(true);
  }
  logout() {
    this.loggedIn.set(false);
  }
}
