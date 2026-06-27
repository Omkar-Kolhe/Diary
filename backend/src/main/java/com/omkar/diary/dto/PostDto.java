package com.omkar.diary.dto;

import com.omkar.diary.service.PostService;
import jakarta.persistence.Column;
import jakarta.persistence.Id;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PostDto {


    private int id;
    private String title;
    private String content;
    private String author;


}
