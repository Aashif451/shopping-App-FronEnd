import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuizService } from 'src/app/services/quiz.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-load-quiz',
  templateUrl: './load-quiz.component.html',
  styleUrls: ['./load-quiz.component.css']
})
export class LoadQuizComponent implements OnInit {
  catid:any;
  quizess:any;

  constructor(private _route:ActivatedRoute,
    private _quiz:QuizService) { }

  ngOnInit(): void {
    
    this._route.params.subscribe((params)=>
    {
      this.catid=params['catId'];
      // this.catid=params
      console.log(params);
      if(this.catid == 0){
        console.log("load all the quiz");
        this._quiz.getActiveQuizes().subscribe(
          (data:any)=>{
            this.quizess=data;
            console.log(this.quizess);
          },
          (error)=>{
            console.log(error);
            Swal.fire("Error !!","error in loading data","error");
      
          }
        )
  
  
      }else{
        console.log('load specific quiz');
        this._quiz.getActiveQuizesOfCategory(this.catid).subscribe(
          (data:any)=>{
            this.quizess=data;
            console.log(this.quizess);
          },
          (error)=>{
            console.log(error);
           // Swal.fire("Error !!","error in loading data","error");
      
          }

        );
        // this.quizess=[];
  
      }
    });
    


  }

}
