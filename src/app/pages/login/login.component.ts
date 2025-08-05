import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginData = {
    username: '',
    password: ''
  };

  constructor(private snack: MatSnackBar, private login: LoginService, private router:Router) { }

  ngOnInit(): void {
  }


  formSubmit() {
    console.log('login button clicked');

    if (this.loginData.username.trim() == '' || this.loginData.username.trim() == null) {

      this.snack.open('Username Required !!!', '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });
      return;
    }

    if (this.loginData.password.trim() == '' || this.loginData.password.trim() == null) {

      this.snack.open('Password Required !!!', '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });
      return;
    }

    //request to genrate token

    this.login.genrateToken(this.loginData).subscribe(
      (data: any) => {

        console.log('success');
        console.log(data);
        //login
        this.login.loginUser(data.token);
        this.login.getcurrentUser().subscribe(
          (user: any) => {
            this.login.setUser(user);
            console.log(user);
            //redirect .... ADMIN:admin-dashboard
            //redirect ....Normal: normal-dashboard
            if(this.login.userRole()=='ADMIN'){

              //admin user dashboard
             // window.location.href='/admin-dashboard';
             this.router.navigate(['admin-dashboard'])
             this.login.loginStatusSubject.next(true);

            }
            else if(this.login.userRole()=='NORMAL'){

              //normal user Dashboard
             // window.location.href='/user-dashboard';

             this.router.navigate(['user-dashboard'])
             this.login.loginStatusSubject.next(true);

            }else{
              this.login.logout();

            }

          }
        );


      },
      (error) => {
        console.log('Error !');
        console.log(error);
        this.snack.open("invalid user !! please try again",'',{
          duration: 3000,
          verticalPosition: 'top',
          horizontalPosition: 'right'
        })

      }
    );
  }

}
