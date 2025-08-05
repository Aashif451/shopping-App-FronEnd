import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuestionServiceService } from 'src/app/services/question-service.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-add-question',
  templateUrl: './add-question.component.html',
  styleUrls: ['./add-question.component.css']
})
export class AddQuestionComponent implements OnInit {

  qid:any;
  qTitle:any;
  question={
    quiz:{
      qid:'',

    },
    content:'',
    option1:'',
    option2:'',
    option3:'',
    option4:'',
    answer:'',

  };

  constructor(private _route1:ActivatedRoute,private _question: QuestionServiceService) { }

  ngOnInit(): void {
    this.qid=this._route1.snapshot.params['qid'];
    this.qTitle=this._route1.snapshot.params['title'];
   // alert(this._route1.snapshot.params['qid']);
    this.question.quiz['qid']= this.qid;


        

  }
  formSubmit(){
    if(this.question.content==null || this.question.content== ''){
      Swal.fire('Required!!','Plz fill mandatory field','error')
      return;
    }
    if(this.question.option1==null || this.question.option1== ''){
      Swal.fire('Required!!','Plz fill mandatory field','error')
      return;
    }
    if(this.question.option2==null || this.question.option2== ''){
      Swal.fire('Required!!','Plz fill mandatory field','error')
      return;
    }
    if(this.question.option3==null || this.question.option3== ''){
      Swal.fire('Required!!','Plz fill mandatory field','error')
      return;
    }
    if(this.question.option4==null || this.question.option4== ''){
      Swal.fire('Required!!','Plz fill mandatory field','error')
      return;
    }
    if(this.question.answer==null || this.question.answer== ''){
      Swal.fire('Required!!','Plz fill mandatory field','error')
      return;
    }
    this._question.addQuestion(this.question).subscribe(
      (data:any)=>{
        this.question=data;
        Swal.fire('Success!!','Qurestion Added Succesfully','success')
        console.log(this.question)
        this.question.answer='';
        this.question.content='';
        this.question.option1='';
        this.question.option2='';
        this.question.option3='';
        this.question.option4='';

      },
      (error)=>{
        console.log(this.question)
        Swal.fire('Error !!','Error in Adding Question from server','error')
        
      }

    )

  }

}
