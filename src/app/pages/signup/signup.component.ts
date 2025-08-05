import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserServiceService } from 'src/app/services/user-service.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {

  constructor(
    private UserServiceService: UserServiceService,
    private snack: MatSnackBar,
  ) { }

  public user = {
    username: "",
    password: "",
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    aboutUser: "",
    profile: "",
  };

  ngOnInit(): void {
  }



  formSubmit() {
    console.log(this.user)
    if (this.user.username == null || this.user.username == '') {
      // alert("user is required");
      this.snack.open("User Name is Required !!", '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });
      return;

    }
    else if (this.user.password == null || this.user.password == '') {
      // alert("user is required");
      this.snack.open("password is Required !!", '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });

      return;

    }
    else if (this.user.firstName == null || this.user.firstName == '') {
      // alert("user is required");
      this.snack.open("firstName is Required !!", '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });
      return;


    }
    else if (this.user.lastName == null || this.user.lastName == '') {
      // alert("user is required");
      this.snack.open("lastName is Required !!", '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });

      return;

    }
    else if (this.user.email == null || this.user.email == '') {
      // alert("user is required");
      this.snack.open("email is Required !!", '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });
      return;


    }
    else if (this.user.phoneNumber == null || this.user.phoneNumber == '') {
      // alert("user is required");
      this.snack.open("phoneNumber is Required !!", '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });

      return;

    }
    else if (this.user.aboutUser == null || this.user.aboutUser == '') {
      // alert("user is required");
      this.snack.open("aboutUser is Required !!", '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });

      return;

    }
    else {
      //alert("data submited");

      // add user
      this.UserServiceService.addUser(this.user).subscribe(
        (data) => {
          //succes
          console.log(data);
          //alert("success");
          Swal.fire('Success','User Successfully Registered','success')


        },
        (error) => {
          //error
          console.log(error);
          //alert("something went wrong");
          Swal.fire('Error','something went wrong plz try again','error')
        }

      );
    }

  }
}
