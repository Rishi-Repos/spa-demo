import { Routes } from '@angular/router';
import { Kittens } from './kittens/kittens';
import { Puppies } from './puppies/puppies';
import { Ducklings } from './ducklings/ducklings';

export const routes: Routes = [
    {
        path: 'kittens',
        component: Kittens
    },
    {
        path: 'puppies',
        component: Puppies
    },
    {
        path: 'ducklings',
        component: Ducklings
    },
];
