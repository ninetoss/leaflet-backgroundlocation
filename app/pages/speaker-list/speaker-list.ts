import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; // 1. Added Router import
import {
  IonAvatar,
  IonButton, // 2. Added IonButton
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon, // 3. Added IonIcon
  IonItem,
  IonLabel,
  IonList,
  IonMenuButton,
  IonRow,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons'; // 4. Added addIcons
import { logOut } from 'ionicons/icons'; // 5. Added logOut icon
import { Speaker } from '../../interfaces/conference.interfaces';
import { ConferenceService } from '../../providers/conference.service';

@Component({
    selector: 'page-speaker-list',
    templateUrl: 'speaker-list.html',
    styleUrls: ['./speaker-list.scss'],
    imports: [
        IonHeader,
        IonToolbar,
        IonButtons,
        IonMenuButton,
        IonTitle,
        IonContent,
        IonGrid,
        IonRow,
        IonCol,
        IonCard,
        IonCardHeader,
        IonItem,
        IonAvatar,
        IonLabel,
        IonCardContent,
        IonList,
        RouterLink,
        IonButton, // 6. Register IonButton
        IonIcon,   // 7. Register IonIcon
    ]
})
export class SpeakerListPage {
  private confData = inject(ConferenceService);
  private router = inject(Router); // 8. Inject Router

  speakers: Speaker[] = [];

  constructor() {
    addIcons({ logOut });
  }

  handleLogout() {
      this.router.navigate(['/login']);
  }

  ionViewDidEnter() {
    this.confData.getSpeakers().subscribe(speakers => {
      this.speakers = speakers;
    });
  }
}