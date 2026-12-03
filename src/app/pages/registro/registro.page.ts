import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonNote,
  IonButtons,
  IonBackButton,
} from '@ionic/angular';

export function passwordMatchValidator(): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;

    if (!password || !confirmPassword) {
      return null;
    }

    return password === confirmPassword ? null : { passwordMismatch: true };
  };
}

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonNote,
    IonButtons,
    IonBackButton,
  ],
})
export class RegistroPage implements OnInit {
  registroForm!: FormGroup;

  // Mínimo 8 caracteres, al menos 1 mayúscula y 1 número
  private passwordPattern = /^(?=.*[A-Z])(?=.*\d).{8,}$/;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.registroForm = this.formBuilder.group(
      {
        usuario: ['', [Validators.required]],
        correo: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            Validators.pattern(this.passwordPattern),
          ],
        ],
        confirmPassword: ['', [Validators.required]],
      },
      {
        validators: passwordMatchValidator(),
      }
    );
  }

  get f() {
    return this.registroForm.controls;
  }

  onSubmit() {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    const datosUsuario = {
      usuario: this.registroForm.value.usuario,
      correo: this.registroForm.value.correo,
      password: this.registroForm.value.password,
    };

    console.log('Formulario de registro válido:', datosUsuario);
  }
}