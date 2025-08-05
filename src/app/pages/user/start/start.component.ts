import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { LocationStrategy } from '@angular/common';
import { QuestionServiceService } from 'src/app/services/question-service.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-start',
  templateUrl: './start.component.html',
  styleUrls: ['./start.component.css']
})
export class StartComponent implements OnInit {

  qid: any;
  questions: any;
  // ans:any;

  //mark Evaluation
  marksGot = 0;
  CorrectAnswers = 0;
  attempted = 0;
  isSubmit = false;
  timer: any;

  constructor(private locationSt: LocationStrategy,
    private _route: ActivatedRoute,
    private _question: QuestionServiceService) { }

  ngOnInit(): void {
    this.preventBackButton();
    this.qid = this._route.snapshot.params['qid'];
    console.log(this.qid);
    this.loadQuestion();
  }
  loadQuestion() {
    this._question.getQuestionOfQuizForTest(this.qid).subscribe(
      (data: any) => {

        this.questions = data;
        this.timer = this.questions.length * 2 * 60;
        
        console.log(this.questions);
        this.startTimer();

      }, (error) => {
        console.log(error);
      }
    );

  }

  preventBackButton() {
    history.pushState(null, '', location.href);
    this.locationSt.onPopState(() => {
      history.pushState(null, '', location.href);

    });


  }

  submitQuiz() {
    Swal.fire({
      icon: 'info',
      title: "Do you want to Submit the Quiz ?",
      //showDenyButton:true,
      confirmButtonText: 'Submit',
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.evalQuiz();





      }
      else if (result.isDenied) {

      }
    }
    );



  }
  startTimer() {
    let t = window.setInterval(() => {
      if (this.timer <= 0) {
        this.evalQuiz();
        clearInterval(t);
      } else {
        this.timer--;
      }



    }, 1000)

  }
  getFormattedTime() {
    let mm = Math.floor(this.timer / 60);
    let ss = this.timer - mm * 60;
    return `${mm} min :${ss} sec`;


  }


  evalQuiz() {
    // calculation
    console.log(this.questions);
    this.questions.forEach((q:any) => {
      
      this._question.evalQuiz(this.questions).subscribe(
        (data: any) => {
          console.log(data);
          this.marksGot=parseFloat(Number(data.marksGot).toFixed(2));
          this.CorrectAnswers=data.CorrectAnswers;
          this.attempted=data.attempted;
          this.isSubmit = true;
          



        },(error)=>{
          console.log(error);
          
        }
        );

     
   
  
  
  });
}



    // console.log("this is max mark"+this.questions[0].quiz.maxMark);
    // console.log("this is the length"+ this.questions.length);



    // if(q.givenAnswer == q.answer)
    // {
    //   this.CorrectAnswers++;

    //   let markSingle = this.questions[0].quiz.maxMark / this.questions.length; 




    //   this.marksGot += markSingle;



    // }
    // if(q.givenAnswer != '' && q.givenAnswer.trim != '' && q.givenAnswer != null &&  q.givenAnswer != undefined ){
    //    this.attempted++;


    // }




  
  //  console.log("correct answer:"+this.CorrectAnswers);
  //   console.log("mark obtain :"+ this.marksGot);
  //    console.log("question "+this.questions);
  // console.log("attempted " + this.attempted);

  printPage(){
    window.print();
  }



}
