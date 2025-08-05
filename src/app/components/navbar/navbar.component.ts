import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  islogedin=false;
  user=null;

  constructor(public login:LoginService ,private router:Router) { }

  ngOnInit(): void {
    this.islogedin=this.login.isLogin();
    this.user=this.login.getUser();
    this.login.loginStatusSubject.asObservable().subscribe((data) => {
      this.islogedin=this.login.isLogin();
    this.user=this.login.getUser();

    });
  }

  public logout(){
    this.login.logout();
    // this.islogedin=false;
    // this.user=null;
    
     window.location.reload();
    // this.router.navigate(['login']);

  }
}
