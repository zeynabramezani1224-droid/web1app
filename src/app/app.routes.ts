import { Routes } from '@angular/router';
import { HomePage } from './+pages/home-page/home-page';
import { AboutPage } from './+pages/about-page/about-page';
import { ProductPage } from './+pages/product-page/product-page';
import { Support } from './+pages/support/support';
import { ContactPage } from './+pages/contact-page/contact-page';

export const routes: Routes = [
    { path: "home", component: HomePage },
    { path: "about", component: AboutPage },
    { path: 'product', component: ProductPage },
    { path: 'support', component: Support },
    { path: 'contact', component: ContactPage },
    {path:'', redirectTo:'/home', pathMatch:'full'},
    {path:'**',redirectTo:'/home',pathMatch:'full'}
];
