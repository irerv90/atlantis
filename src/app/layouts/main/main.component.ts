import {Component} from '@angular/core';
import {NavigationEnd, Router, RouterOutlet} from "@angular/router";
import {TranslateModule} from "@ngx-translate/core";
import { filter } from 'rxjs';

@Component({
    selector: 'app-main',
    imports: [
        RouterOutlet,
        TranslateModule,
    ],
    templateUrl: './main.component.html',
    styleUrls: ['./main.component.scss']
})
export class MainComponent{

    isRegister = false;

    constructor(private router: Router) {
        this.isRegister = this.router.url === '/es/registration';
    }
  // private _authService: AuthService = inject(AuthService);
  // private _rolesService: RolesService = inject(RolesService);

  // isAllowed(roles: Roles[]){
  //   return this._rolesService.isAllowed(roles);
  // }
}
