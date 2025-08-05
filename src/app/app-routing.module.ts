import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddCategoryComponent } from './pages/admin/add-category/add-category.component';
import { AddQuestionComponent } from './pages/admin/add-question/add-question.component';
import { AddQuizComponent } from './pages/admin/add-quiz/add-quiz.component';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard.component';
import { UpdateQuizComponent } from './pages/admin/update-quiz/update-quiz.component';
import { ViewCategoryComponent } from './pages/admin/view-category/view-category.component';
import { ViewQuizQuestionComponent } from './pages/admin/view-quiz-question/view-quiz-question.component';
import { ViewQuizesComponent } from './pages/admin/view-quizes/view-quizes.component';
import { WelcomeComponent } from './pages/admin/welcome/welcome.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { SignupComponent } from './pages/signup/signup.component';
import { InstructionsComponent } from './pages/user/instructions/instructions.component';
import { LoadQuizComponent } from './pages/user/load-quiz/load-quiz.component';
import { StartComponent } from './pages/user/start/start.component';
import { UserDashboardComponent } from './pages/user/user-dashboard/user-dashboard.component';
import { AdminGuard } from './services/admin.guard';
import { NormalGuard } from './services/normal.guard';




const routes: Routes = [
  {
    path:'',
    component:HomeComponent,
    pathMatch:'full',
    
  },
  {
    path:'signup',
    component:SignupComponent,
    pathMatch:'full',
    
  },
  {
    path:'login',
    component:LoginComponent,
    pathMatch:'full',
  },
  {
    path:'admin-dashboard',
    component:AdminDashboardComponent,
    canActivate:[AdminGuard],
    children:[
      {
        path:'',
      component:WelcomeComponent,


      },

    {
      path:'profile',
      component:ProfileComponent,
    },
    {
      path:'Categories',
      component:ViewCategoryComponent,
    },
    {
      path:'add_categories',
      component:AddCategoryComponent,
    }, 
    {
      path:'view_quizes',
      component:ViewQuizesComponent,



    },
    {
      path:'add_quiz',
      component:AddQuizComponent,



    },{
      path:'quiz/:qid',
      component:UpdateQuizComponent,



    },
    {
      path:'view-question/:qid/:title',
      component:ViewQuizQuestionComponent,



    },
    {
      path:'Add-question/:qid/:title',
      component:AddQuestionComponent,



    },
    
     
      


    ],

  },
  {
    path:'user-dashboard',
    component:UserDashboardComponent,
    canActivate:[NormalGuard],
    children:[
      {
        path:':catId',
      component:LoadQuizComponent,


      },
      {
        path:'instruction/:qid',
      component:InstructionsComponent,


      },
     
    ],
   

  },
  {
    path:'start/:qid',
  component:StartComponent,
  canActivate:[NormalGuard],


  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
