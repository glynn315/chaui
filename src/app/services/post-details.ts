import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { PostDetails } from '../models/post-details.model';
import { environment } from '../../environments/environment';
import { ThisReceiver } from '@angular/compiler';


@Injectable({
  providedIn: 'root'
})
export class PostDetailsService {

    private apiUrl = `${environment.apiUrl}/post-details`
    private webhookUrl = 'https://n8n.srv1205015.hstgr.cloud/webhook-test/cha-posting';
    constructor(private http: HttpClient) { }
    getAll(): Observable<PostDetails[]>
    {
      return this.http.get<PostDetails[]>(this.apiUrl);
    }

    getById(id: number): Observable<PostDetails>
    {
      return this.http.get<PostDetails>(`${this.apiUrl}/${id}`);
    }

    create(data: PostDetails): Observable<PostDetails>
    {
      return this.http.post<PostDetails>(this.apiUrl, data);
    }
    update(id: number, data: PostDetails): Observable<PostDetails>
    {
      return this.http.put<PostDetails>(`${this.apiUrl}/${id}`, data);
    }

    delete(id: number): Observable<any>
    {
      return this.http.delete(`${this.apiUrl}/${id}`);
    }

    testWebhook(): Observable<any>{
      return this.http.post(this.webhookUrl, {test: true,message: 'Webhook test from Angular',datetime: new Date()

      });
    }


}
