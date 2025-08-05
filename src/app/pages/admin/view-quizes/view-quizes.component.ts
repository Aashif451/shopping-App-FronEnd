import { Component, OnInit } from '@angular/core';
import { QuizService } from 'src/app/services/quiz.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-view-quizes',
  templateUrl: './view-quizes.component.html',
  styleUrls: ['./view-quizes.component.css']
})
export class ViewQuizesComponent implements OnInit {

  quizzes=[
     {

      qid:'',
    title:'',
    description:'',
    maxMark:'',
    numberOfQuestion:'',
    active:'',
    category:{
      title:''
    }
  }
 
]

  constructor(private _quiz:QuizService) { 

  }

  ngOnInit(): void {
    this._quiz.quizess().subscribe(
      (data:any)=>{
        this.quizzes=data;
        console.log(this.quizzes);
        
      },
      (error)=>{
        console.log(error);
        Swal.fire('Error !','Error in loading Data',error);

      }

    );
  }

  //delete quiz
  public deleteQuiz(qId:any){
    Swal.fire({
      icon:'info',
      title:"Are You want to sure ? ",
      confirmButtonText:'Delete',
      showCancelButton:true,
    }).then((result)=>{
      if(result.isConfirmed){

       // delete action
        this._quiz.deleteQuiz(qId).subscribe(

          (data:any)=>{
            this.quizzes= this.quizzes.filter((quiz)=>quiz.qid!=qId);
            Swal.fire('success !','Quiz successfully deleted','success');
          },
          (error)=>{
            
            Swal.fire('Error !','Error in deleting  Quiz',error);
    
          }
    
        );


      }
    }
    )
    

   



  }

}
