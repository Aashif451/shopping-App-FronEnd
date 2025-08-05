import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoryService } from 'src/app/services/category.service';
import { QuizService } from 'src/app/services/quiz.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-update-quiz',
  templateUrl: './update-quiz.component.html',
  styleUrls: ['./update-quiz.component.css']
})
export class UpdateQuizComponent implements OnInit {

  constructor(private _route: ActivatedRoute,private _quiz:QuizService,private _cat:CategoryService) { }

  qId=0;
  quizData: any;
  categories:any;

  ngOnInit(): void {

    this.qId=this._route.snapshot.params['qid'];
   // alert(this.qId);
   this._quiz.getQuiz(this.qId).subscribe(
    (data:any)=>{
      this.quizData=data;
      console.log(this.quizData);
      
    },
    (error)=>{
      console.log(error);
      Swal.fire('Error !','Error in loading Data',error);

    }




   );
   this._cat.categories().subscribe((Data:any)=>{
    this.categories=Data;

   },
   (error)=>{
    console.log("error in loading !");

   }

   
   );
  }

  //update quiz

  public updateQuiz(){

    this._quiz.UpdateQuiz(this.quizData).subscribe(
      (data:any)=>{
        //this.quizData=data;
        console.log(data);
        Swal.fire('Success !','Quiz Updated','success');
        
      },
      (error)=>{
        console.log(error);
        Swal.fire('Error !','Error in updating  Quiz',error);
  
      }



    );
  }

}
