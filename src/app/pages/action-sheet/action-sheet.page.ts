import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActionSheetController, IonContent, IonButton } from '@ionic/angular';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-action-sheet',
  templateUrl: './action-sheet.page.html',
  styleUrls: ['./action-sheet.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonButton, HeaderComponent],
})
export class ActionSheetPage implements OnInit {

  constructor(private actionSheetController: ActionSheetController) {}

  ngOnInit() {}

  onClick() {
    this.presentActionSheet();
  }

  async presentActionSheet() {
    const actionSheet = await this.actionSheetController.create({
      header: 'Álbumes',
      backdropDismiss: false,
      buttons: [
        {
          text: 'Eliminar',
          role: 'destructive',
          icon: 'trash-outline',
          cssClass: 'rojo',
          handler: () => {
            console.log('Eliminar presionado');
          },
        },
        {
          text: 'Compartir',
          icon: 'share-outline',
          handler: () => {
            console.log('Compartir presionado');
          },
        },
        {
          text: 'Reproducir',
          icon: 'caret-forward-circle-outline',
          handler: () => {
            console.log('Reproducir presionado');
          },
        },
        {
          text: 'Favorito',
          icon: 'heart-outline',
          handler: () => {
            console.log('Favorito presionado');
          },
        },
        {
          text: 'Cancelar',
          icon: 'close-outline',
          role: 'cancel',
          handler: () => {
            console.log('Cancelar presionado');
          },
        },
      ],
    });

    await actionSheet.present();
  }
}