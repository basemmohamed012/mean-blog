import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule], // مهم جدًا
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  blogPosts: any[] = [];
  selectedPostId: number | null = null;
  title = 'Mean Blog';

  constructor(private http: HttpClient) {
    // جلب بيانات المدونات من backend
    this.http.get<any[]>('http://localhost:3000/api/posts')
      .subscribe(data => this.blogPosts = data);
  }

  toggleDescription(id: number) {
    this.selectedPostId = this.selectedPostId === id ? null : id;
  }
}
