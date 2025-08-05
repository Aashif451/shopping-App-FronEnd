import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CategoryService } from 'src/app/services/category.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrls: ['./add-category.component.css']
})
export class AddCategoryComponent implements OnInit {

category={
  title:'',
  discription:''

};
  constructor(
    private _category:CategoryService,
    private _snack :MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  //submit form

  formSubmit()
  {
    if(this.category.title.trim()=='' || this.category.title == null){
      this._snack.open('Title is required!!', '',{
        duration:3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });
      return;
    }
    console.log('formSubmit:',this.category.title);
    this._category.addCategory(this.category).subscribe(
      (data:any)=>{
        this.category.discription='';
        this.category.title='';
        console.log(data);

       
        Swal.fire('success !!','Category added successfully','success');
      },
      (error)=>{
        console.log(error);
        Swal.fire('Error !!','Server Error !!','error');
        
      });
  }

}
