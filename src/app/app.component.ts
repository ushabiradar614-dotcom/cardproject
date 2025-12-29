import { Component } from '@angular/core';
import { postsData } from './shared/consts/posts';
import { Ipost } from './shared/models/posts';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'cardproject';

  postsArr : Array<Ipost> = postsData
}