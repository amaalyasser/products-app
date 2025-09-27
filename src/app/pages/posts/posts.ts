import { Component } from '@angular/core';
import { Global } from '../../services/global';

@Component({
  selector: 'app-posts',
  standalone: false,
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})

export class Posts {
  posts: any = [];
  searchText: string = '';

  constructor(private global: Global) {}

  ngOnInit() {
    this.global.getPosts().subscribe({
      next: (res) => {
        this.posts = res.products;
      },
      error: (err) => {
        console.error(err);
      },
      complete: () => {
        console.log('completed');
      }
    });
  }

  get filteredPosts(): any[] {
    if (!this.posts) return [];
    if (!this.searchText) return this.posts;
    const lowerSearch = this.searchText.toLowerCase();
    return this.posts.filter((x: { title: string; }) => x.title.toLowerCase().startsWith(lowerSearch));
  }
}
