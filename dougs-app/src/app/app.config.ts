import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { InMemoryCache } from '@apollo/client';
import { MAT_DATE_LOCALE } from '@angular/material/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {provide: MAT_DATE_LOCALE, useValue: 'fr-FR'},
    provideApollo(() => {
      const httpLink = inject(HttpLink);

      // Créer un objet d'en-têtes avec type 'any' pour contourner la vérification de type
      const headers: any = {
        "apollo-require-preflight": "true"
      };

      return {
        link: httpLink.create({
          uri: "http://localhost:4000/graphql",
          headers: headers
        }),
        cache: new InMemoryCache(),
        defaultOptions: {
          watchQuery: {
            fetchPolicy: 'network-only',
            errorPolicy: 'ignore',
          },
          query: {
            fetchPolicy: 'network-only',
            errorPolicy: 'all',
          },
        }
      };
    })
  ]
};
