import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Global } from '../../services/global';

@Component({
  selector: 'app-single-post',
  standalone: false,
  templateUrl: './single-post.html',
  styleUrl: './single-post.css'
})
export class SinglePost {
  post : any = {}
  allPosts : any[] =[]

  constructor(private activated : ActivatedRoute , private global : Global){}

  ngOnInit(){
    let id = this.activated.snapshot.paramMap.get('postId')
    this.activated.paramMap.subscribe({
      next : (param)=>{
        console.log(`${param.get('postId')}`)
        this.global.getSinglePost(param.get('postId')).subscribe({
          next:(res)=>{
            debugger;
            console.log(res)
            this.post = res   
            this.selectedImage = this.post.images[0];

          }
        })
      }
    })
    console.log(id)
    this.global.getPosts().subscribe({
      next: (res)=>{
         debugger;
        this.allPosts = res.products
      }
    })


  }
selectedImage: string | null = null;

showImage(img: string): void {
  this.selectedImage = img;
}
}
