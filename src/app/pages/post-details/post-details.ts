import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostDetailsService } from '../../services/post-details';
import { PostDetails } from '../../models/post-details.model';

@Component({
  selector: 'app-post-details',
  standalone: true,
  imports: [HttpClientModule, FormsModule, CommonModule],
  templateUrl: './post-details.html',
  styleUrl: './post-details.css',
  providers: [PostDetailsService]
})
export class PostDetails1 implements OnInit {

  posts: PostDetails[] = [];

  form: PostDetails = {
    image_posting: '',
    image_details: '',
    date_inserted: '',
    date_posted: '',
    posting_status: ''
  };

  constructor(private postService: PostDetailsService) {}

  ngOnInit(): void {
    this.displayPosts();
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    this.readFile(file);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const file = event.dataTransfer?.files[0];
    if (file && file.type.startsWith('image/')) {
      this.readFile(file);
    }
  }

  private readFile(file: File): void {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.form.image_posting = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  createPost(): void {
    this.postService.create(this.form).subscribe({
      next: () => {
        alert('Post Created');
        this.resetForm();
        this.displayPosts();
      },
      error: (err) => console.error(err)
    });
  }

  displayPosts(): void {
    this.postService.getAll().subscribe((data) => {
      this.posts = data;
    });
  }

  sendWebhook(): void {
    this.postService.testWebhook().subscribe({
      next: () => alert('Webhook triggered'),
      error: () => alert('Webhook failed')
    });
  }

  deletePost(id: number): void {
    this.postService.delete(id).subscribe(() => {
      this.displayPosts();
    });
  }

  private resetForm(): void {
    this.form = {
      image_posting: '',
      image_details: '',
      date_inserted: '',
      date_posted: '',
      posting_status: ''
    };
  }
}
