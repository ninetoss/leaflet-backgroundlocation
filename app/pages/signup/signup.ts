import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonMenuButton,
  IonTitle,
  IonToolbar,
  IonCol,
  IonRow,
  AlertController 
} from '@ionic/angular/standalone';

// 1. Updated interface to match React formData
export interface UserRegisterData {
  username: string;
  password: string;
}

@Component({
  selector: 'page-signup',
  templateUrl: 'signup.html',
  styleUrls: ['./signup.scss'],
  standalone: true,
  imports: [
    IonRow,
    IonCol,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonTitle,
    IonContent,
    IonInput,
    IonButton,
    HttpClientModule
  ]
})
export class SignupPage {
  private http = inject(HttpClient);
  private alertController = inject(AlertController);
  private router = inject(Router);

  // 2. Initialize object with new fields
  signup: UserRegisterData = { 
    username: '', 
    password: ''
  };
  
  submitted = false;

  async onSignup(form: NgForm) {
    this.submitted = true;

    if (form.valid) {
      // 3. Updated URL to match React axios call
      const url = 'https://dntservicetruck.co.th/backend/signup.php';
      
      this.http.post(url, this.signup).subscribe({
        next: async (response) => {
          await this.showAlert('Success', 'Username registered successfully!');
          
          // Clear form
          form.resetForm();
          this.signup = { username: '', password: '' };
        },
        error: async (error) => {
          console.error('Error:', error);
          await this.showAlert('Error', 'Registration failed. Please try again.');
        }
      });
    }
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }
}