import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuizService } from 'src/app/services/quiz.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-instructions',
  templateUrl: './instructions.component.html',
  styleUrls: ['./instructions.component.css']
})
export class InstructionsComponent implements OnInit {
qid:any;
quiz:any;

  constructor(private _rout:ActivatedRoute,private _quiz:QuizService, private _router:Router) { }

  ngOnInit(): void {
    this.qid=this._rout.snapshot.params['qid'];
    console.log(this.qid);
    this._quiz.getQuiz(this.qid).subscribe(
      (data:any)=>{
      this.quiz=data;
      console.log(this.quiz);
    },
    (error)=>{
      console.log(error);
      Swal.fire("Error !!","error in loading data","error");

    }


    );
  }

  //start Quiz
  public startQuiz(){
    Swal.fire({
      icon:'info',
      title:"Do you want to Start the Quiz ?",
      //showDenyButton:true,
      confirmButtonText:'Start',
      showCancelButton:true,
    }).then((result)=>{
      if(result.isConfirmed){

       // start action
        this._router.navigate(['/start/' + this.qid]);
        //.subscribe(

        //   (data:any)=>{
        //     this.quizzes= this.quizzes.filter((quiz)=>quiz.qid!=qId);
        //     Swal.fire('success !','Quiz successfully deleted','success');
        //   },
        //   (error)=>{
            
        //     Swal.fire('Error !','Error in deleting  Quiz',error);
    
        //   }
    
        // );


      }
      else if(result.isDenied){

      }
    }
    );


  }

}
