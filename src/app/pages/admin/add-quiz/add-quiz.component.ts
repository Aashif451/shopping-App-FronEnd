import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CategoryService } from 'src/app/services/category.service';
import { QuizService } from 'src/app/services/quiz.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-quiz',
  templateUrl: './add-quiz.component.html',
  styleUrls: ['./add-quiz.component.css']
})
export class AddQuizComponent implements OnInit {

  categories=[
    {
      cid:'',
      title:''
    },
    

  ]
  quizData={
    title:'',
    description:'',
    MaxMark:'',
    numberOfQuestion:'',
    active:true,
    category: {
      
},



  };

  constructor(private _cat:CategoryService,private _snack:MatSnackBar,private quiz:QuizService) { }

  ngOnInit(): void {
    this._cat.categories().subscribe(
      (data:any)=>{
        this.categories=data;
        console.log(this.categories)

      },
      (error)=>{
        console.log(this.categories)
        Swal.fire('Error !!','Error in loading data from server','error')
        
      }
    )
  }

  //add quiz
  public addQuiz(){
    if(this.quizData.title.trim()=='' || this.quizData.title.trim()==null  ){
      this._snack.open("aboutUser is Required !!", '', {
        duration: 3000,
        verticalPosition: 'top',
        horizontalPosition: 'right'
      });
      return;
    }
      //validation
      //call server
      this.quiz.addQuiz(this.quizData).subscribe(
        (data)=>{
          console.log(data);
          Swal.fire('succes','Quiz is added','success');
          this.quizData={
            title:'',
            description:'',
            MaxMark:'',
            numberOfQuestion:'',
            active:true,
            category:{
                  
            },
        
        
        
        
         };
         },
        (error)=>{
          Swal.fire('error','error while add quiz','error');
          
        });
        

    }
    

  }


