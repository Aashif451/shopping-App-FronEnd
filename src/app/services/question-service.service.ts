import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class QuestionServiceService {

  constructor(private _http:HttpClient) { }

  public getQuestionOfQuiz(qid:any){
    return this._http.get(`${baseUrl}/Question/quiz/all/${qid}`);

  }

  public getQuestionOfQuizForTest(qid:any){
    return this._http.get(`${baseUrl}/Question/quiz/${qid}`);

  }

 // add question
 public addQuestion(question:any){
  return this._http.post(`${baseUrl}/Question/`,question);

}


 // add question
 public deleteQuestion(quesId:any){
  console.log(quesId);
  return this._http.delete(`${baseUrl}/Question/${quesId}`);

}

//evalQuiz
public evalQuiz(questions:any){
 /// console.log(questions);
  
  return this._http.post(`${baseUrl}/Question/eval-quiz`,questions);


}
}
