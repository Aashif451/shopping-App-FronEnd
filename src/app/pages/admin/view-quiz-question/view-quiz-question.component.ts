import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { QuestionServiceService } from 'src/app/services/question-service.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-view-quiz-question',
  templateUrl: './view-quiz-question.component.html',
  styleUrls: ['./view-quiz-question.component.css']
})
export class ViewQuizQuestionComponent implements OnInit {
  qId:any;
  qTitle:any;
  Questions=[{
    quesId:1,
    content:'',
    option1:'',
    option2:'',
    option3:'',
    option4:'',
    answer:'',
  }
    
  ];

  constructor( private _route :ActivatedRoute,
    private _question:QuestionServiceService,
    private _snack :MatSnackBar,
    ) { }

  ngOnInit(): void {
    this.qId=this._route.snapshot.params['qid'];
    this.qTitle=this._route.snapshot.params['title'];
    this._question.getQuestionOfQuiz(this.qId).subscribe(
      (data:any)=>{
        this.Questions=data;
        console.log(this.Questions);
        
      },
      (error)=>{
        console.log(error);
        Swal.fire('Error !','Error in loading Data',error);

      }
      



    )
    console.log(this.qId);
    console.log(this.qTitle);
  }

  //delete question

  public deleteQuestion(QuesId:any){
    alert("this is delete "+QuesId);
    Swal.fire({
      icon:'info',
      title:"Are You want to sure ? ",
      confirmButtonText:'Delete',
      showCancelButton:true,
    }).then((result)=>{
      if(result.isConfirmed){

       // delete action
        this._question.deleteQuestion(QuesId).subscribe(

          (data:any)=>{
            this.Questions= this.Questions.filter((q)=>q.quesId != QuesId);
            this._snack.open("Question Deleted Successfully !!", '', {
              duration: 3000,
              verticalPosition: 'top',
              horizontalPosition: 'right'
            });
          },
          (error)=>{
            
            Swal.fire('Error !','Error in deleting  Question',error);
    
          }
    
        );


      }
    }
    );
   
  }

}
