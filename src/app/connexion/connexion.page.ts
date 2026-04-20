import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-connexion',
  templateUrl: './connexion.page.html',
  standalone: false,
  styleUrls: ['./connexion.page.scss'],
})
export class ConnexionPage implements OnInit {

  formulaire! : FormGroup
  constructor(private fb: FormBuilder) {
    this.formulaire = this.fb.group({
      email: ['',Validators.required,Validators.email],
      password: ['',Validators.required,Validators.minLength(6)],
    });
   }

  ngOnInit() {
    
  }

  Soumettre(){
    console.log("bouton clique")
    if(this.formulaire.valid){
      console.log(this.formulaire.value);
    }else{
      console.log("formulaire non valide")
    }
  }

}
