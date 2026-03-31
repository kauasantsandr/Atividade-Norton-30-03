import { Routes } from '@angular/router';
import { Cadastro } from './cadastro/cadastro';
import { Vitrine } from './vitrine/vitrine';
import { DetalhesProduto } from './detalhes-produto/detalhes-produto';


export const routes: Routes = [
    {path: '', component: Vitrine},
    {path: 'vitrine', component: Vitrine},
    {path: 'cadastro', component: Cadastro},
    {path: 'produto/:id', component: DetalhesProduto}
];
