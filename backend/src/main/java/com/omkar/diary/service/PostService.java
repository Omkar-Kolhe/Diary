package com.omkar.diary.service;

import com.omkar.diary.dto.PostDto;
import com.omkar.diary.dto.AddNewPostDto;

import java.util.List;
import java.util.Map;

public interface PostService {
    List<PostDto> findAll();

    PostDto findById(int id);

    PostDto createPost(AddNewPostDto addNewPostDto);

    void deletePost(int id);

    PostDto updatePost(int id, AddNewPostDto addNewPostDto);

    PostDto partialUpdatePost(int id, Map<String, Object> values);
}
