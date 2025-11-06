import { Routes } from '@angular/router';
import { PaginaInicio } from './paginas/pagina-inicio/pagina-inicio';
export 
const routes: Routes = [
    {path:'',redirectTo:'/pagina_inicio',pathMatch:'full'},
  { path: 'pagina-inicio', component: PaginaInicio }

];
