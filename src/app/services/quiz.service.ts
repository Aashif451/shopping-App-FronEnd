import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  constructor(private _http:HttpClient) { }

  //get quizes
  public quizess(){
    return this._http.get(`${baseUrl}/quiz/`);
  }
  //add Quiz
  public addQuiz(quiz:any){
    return this._http.post(`${baseUrl}/quiz/`,quiz);
    // return 1;

  }
  //delete Quiz
  public deleteQuiz(qid:any){
    
    return this._http.delete(`${baseUrl}/quiz/${qid}`);
    // return 1;

  }

  //get single quiz
  public getQuiz(qid:any){
    return this._http.get(`${baseUrl}/quiz/${qid}`);

  }

  //update quiz
  public UpdateQuiz(Quiz:any){
    return this._http.put(`${baseUrl}/quiz/`,Quiz);


  }
 //get quizzes of category
 public getQuezesOfCategory(cid:any){
  return this._http.get(`${baseUrl}/quiz/category/${cid}`);


}
//get active quizes
public getActiveQuizes(){
  return this._http.get(`${baseUrl}/quiz/active`);


}

//get Active Quizess of category
public getActiveQuizesOfCategory(cid:any){
  return this._http.get(`${baseUrl}/quiz/category/active/${cid}`);


}



 
}
