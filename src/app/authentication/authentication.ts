import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-authentication',
  imports: [FormsModule, CommonModule, ],
  templateUrl: './authentication.html',
  styleUrls: ['./authentication.css'] 
})
export class Authentication implements OnInit {
  signupUsers: any[]=[];
  signupObj:any={
    userName:'',
    email:'',
    password:'',
  }
  loginObj :any={
    userName:'',
    password:''
  };

constructor(private router:Router){}
  ngOnInit(): void{
   const localData = localStorage.getItem('signupUsers');
   if (localData!= null){
    this.signupUsers=JSON.parse(localData)
   }
  }
  onSignUp(){
    this.signupUsers.push(this.signupObj);
    localStorage.setItem('signupUsers',JSON.stringify(this.signupUsers));
    this.signupObj={
      userName:'',
      email:'',
      password:''
    };
    this.router.navigate(['/todo']);
    
  }
  onLogin(){
   const isUserExist = this.signupUsers.find(m=>m.userName == this.loginObj.userName && m.password ==this.loginObj.password);
   if(isUserExist !=undefined){
    alert('user login Succesfully ')
   }
   else {
    alert('wrong credentials');
   }
  }
}
