import { DatePipe, NgStyle } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // 1. Import Router
import {
  IonButton,
  IonButtons,
  IonContent,
  IonDatetime,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonPopover,
  IonSelect,
  IonSelectOption,
  IonText,
  IonToolbar,
  PopoverController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { ellipsisHorizontal, ellipsisVertical, logOut } from 'ionicons/icons';
import { PopoverPage } from '../about-popover/about-popover';

@Component({
    selector: 'page-about',
    templateUrl: 'about.html',
    styleUrls: ['./about.scss'],
    imports: [
        NgStyle,
        FormsModule,
        DatePipe,
        IonContent,
        IonHeader,
        IonToolbar,
        IonButtons,
        IonMenuButton,
        IonButton,
        IonIcon,
        IonList,
        IonItem,
        IonLabel,
        IonSelect,
        IonSelectOption,
        IonPopover,
        IonDatetime,
        IonText,
    ],
    providers: [PopoverController]
})
export class AboutPage {
  location = 'madison';
  conferenceDate = '2047-05-17';

  selectOptions = {
    header: 'Select a Location',
  };

  private popoverCtrl = inject(PopoverController);
  private router = inject(Router); // 2. Inject the Router

  constructor() {
    addIcons({ ellipsisHorizontal, ellipsisVertical, logOut });
  }

  // 3. Fix: Remove 'const' and make it a class method
  handleLogout() {
      // 4. Fix: Use the router instance to navigate
      this.router.navigate(['/login']);
  }

  async presentPopover(event: Event) {
    const popover = await this.popoverCtrl.create({
      component: PopoverPage,
      event,
    });
    await popover.present();
  }
}