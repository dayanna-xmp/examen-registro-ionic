import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlertController, IonContent, IonButton } from '@ionic/angular';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.page.html',
  styleUrls: ['./alert.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonButton, HeaderComponent],
})
export class AlertPage implements OnInit {

  constructor(private alertController: AlertController) {}

  ngOnInit() {}

  async presentAlert() {
    const alert = await this.alertController.create({
      header: 'Alerta',
      subHeader: 'Subtítulo',
      message: 'Este es un mensaje de alerta.',
      buttons: ['Aceptar'],
    });

    await alert.present();
  }

  async presentAlertMultipleButton() {
    const alert = await this.alertController.create({
      header: 'Alerta múltiple',
      message: 'Selecciona una opción:',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Aceptar',
          handler: () => {
            console.log('Aceptar presionado');
          },
        },
      ],
    });

    await alert.present();
  }

  async presentAlertMultipleButtonAction() {
    const alert = await this.alertController.create({
      header: 'Acciones',
      inputs: [
        {
          name: 'nombre',
          type: 'text',
          placeholder: 'Escribe algo...',
        },
      ],
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Guardar',
          handler: (data) => {
            console.log('Dato ingresado:', data);
          },
        },
      ],
    });

    await alert.present();
  }
}