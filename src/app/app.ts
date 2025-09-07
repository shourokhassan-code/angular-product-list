import { Component, signal } from '@angular/core';
import { ProductsComponent } from '../components/products/products';
import { NavbarComponent } from '../components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductsComponent, NavbarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  protected readonly title = signal('my-app');
}
