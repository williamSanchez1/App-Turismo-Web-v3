import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth.interceptor';
import { IMAGE_CONFIG } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    // Configuración del router
    provideRouter(routes),

    // Configuración de HttpClient con interceptores
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),

    // Deshabilitar advertencias de imágenes NG0913
    {
      provide: IMAGE_CONFIG,
      useValue: {
        disableImageSizeWarning: true,     // Desactiva advertencia de tamaño grande vs renderizado
        disableImageLazyLoadWarning: true  // Opcional: desactiva advertencia de lazy load
      }
    }
  ]
};
