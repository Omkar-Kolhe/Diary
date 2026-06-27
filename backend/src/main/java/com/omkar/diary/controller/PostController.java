package com.omkar.diary.controller;

import com.omkar.diary.dto.AddNewPostDto;
import com.omkar.diary.dto.PostDto;
import com.omkar.diary.service.implementation.PostServiceImplementation;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/posts")
@CrossOrigin(origins = "http://localhost:5173")
public class PostController {

   private final PostServiceImplementation postServiceImplementation;

    public PostController(PostServiceImplementation postServiceImplementation) {
        this.postServiceImplementation = postServiceImplementation;
    }

    @GetMapping
    public List<PostDto> getAll(){
        return postServiceImplementation.findAll();
    }

    @GetMapping("{id}")
    public PostDto findById(@PathVariable("id") int postId){
        return postServiceImplementation.findById(postId);
    }

    @PostMapping
    public PostDto createPost(@RequestBody AddNewPostDto addNewPostDto){
        return postServiceImplementation.createPost(addNewPostDto);
    }

    @DeleteMapping("/delete/{id}")
    public void deletePost(@PathVariable int id){
        postServiceImplementation.deletePost(id);
    }

    @PutMapping("{id}")
    public PostDto updatePost(@PathVariable int id, @RequestBody AddNewPostDto addNewPostDto){
        return postServiceImplementation.updatePost(id, addNewPostDto);
    }

    @PatchMapping("{id}")
    public PostDto partialUpdatePost(@PathVariable int id, @RequestBody Map<String, Object> updates){
        return postServiceImplementation.partialUpdatePost(id, updates);
    }
}
