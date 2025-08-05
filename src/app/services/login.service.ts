import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {


  public loginStatusSubject = new Subject<boolean>();

  constructor(private http: HttpClient) { }


  //get current User

  public getcurrentUser() {
    return this.http.get(`${baseUrl}/current-user`);
  }



  //genrate token

  public genrateToken(loginData: any) {
    return this.http.post(`${baseUrl}/generate-token`, loginData)


  }

  //login user: set token in local storage

  public loginUser(token: any) {

    localStorage.setItem('token', token);
    return true;


  }

  //islogin :user is login or not

  public isLogin() {

    let tokenStr = localStorage.getItem('token');
    if (tokenStr == undefined || tokenStr == '' || tokenStr == null) {
      return false;
    } else {
      return true;

    }

  }

  // logout :remove token from local storage

  public logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return true;
  }

  //get token
  public getToken() {
    return localStorage.getItem('token');
  }

  // set user detail

  public setUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));


  }

  public getUser() {

    let userStr = localStorage.getItem('user');
    if (userStr != null) {
      return JSON.parse(userStr);

    }
    else {
      this.logout();
      return null;


    }

  }


  //get user role 
  public userRole() {
    let user = this.getUser();
    return user.authorities[0].authority;
  }




}
