import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; // Added CommonModule for *ngIf
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonButtons, 
  IonMenuButton, 
  IonInput, 
  IonRow, 
  IonCol, 
  IonButton, 
  IonText
  // IonPage removed
} from '@ionic/angular/standalone';
import axios from 'axios';

@Component({
  selector: 'page-login',
  templateUrl: 'login.html',
  styleUrls: ['./login.scss'],
  standalone: true,
  imports: [
    CommonModule, // Added to support *ngIf
    FormsModule, 
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar, 
    IonButtons, 
    IonMenuButton, 
    IonInput, 
    IonRow, 
    IonCol, 
    IonButton, 
    IonText
    // IonPage removed
  ]
})
export class LoginPage {
  private router = inject(Router);

  // State variables
  username = '';
  password = '';
  errorMessage = '';

  // Function to handle form submission
  async onLogin() {
    this.errorMessage = '';

    try {
      const response = await axios.post('https://dntservicetruck.co.th/backend/server.php', { 
        username: this.username, 
        password: this.password 
      });

      if (response.status === 200) {
        this.router.navigateByUrl('/app/tabs/map'); 
      }
    } catch (error) {
      console.error('Error:', error);
      this.errorMessage = 'Your Username and\nPassword are incorrect.';
    }
  }

  onSignup() {
    this.router.navigateByUrl('/signup');
  }
}