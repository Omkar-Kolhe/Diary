package com.omkar.diary.service.implementation;

import com.omkar.diary.dto.PostDto;
import com.omkar.diary.dto.AddNewPostDto;
import com.omkar.diary.model.Post;
import com.omkar.diary.service.PostService;
import com.omkar.diary.repository.PostRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class PostServiceImplementation implements PostService {

    private final PostRepository postRepository;
    private final ModelMapper modelMapper;
    public PostServiceImplementation(PostRepository postRepository, ModelMapper modelMapper) {
        this.postRepository = postRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public List<PostDto> findAll(){
        return postRepository.findAll()
                .stream()
                .map(post -> modelMapper.map(post, PostDto.class))
                .toList();
    }

    @Override
    public PostDto findById(int id){

        return postRepository.findById(id)
                .map(post -> modelMapper.map(post, PostDto.class))
                .orElseThrow(() -> new IllegalArgumentException("Cannot find post by Id : " + id));
    }

    @Override
    public PostDto createPost(AddNewPostDto addNewPostDto){
        Post post = modelMapper.map(addNewPostDto, Post.class);
        postRepository.save(post);
        return modelMapper.map(post, PostDto.class);
    }

    @Override
    public void deletePost(int id){
       if(!postRepository.existsById(id)){
           throw new IllegalArgumentException("Cannot find post by Id : "+ id);
       }
       Post post = postRepository.getReferenceById(id);
       postRepository.delete(post);
    }

    @Override
    public PostDto updatePost(int id, AddNewPostDto addNewPostDto){
        Post post = postRepository.findById(id)
                        .orElseThrow(() -> new IllegalArgumentException("Cannot find post by Id : "+ id));
        modelMapper.map(addNewPostDto, post);
        post = postRepository.save(post);
        return modelMapper.map(post, PostDto.class);
    }

    @Override
    public PostDto partialUpdatePost(int id, Map<String, Object> updates){
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Cannot find post by Id : "+ id));

        updates.forEach((field, value) ->{
            switch (field){
                case "title" :  post.setTitle((String)value);
                                break;
                case "content" : post.setContent((String) value);
                                break;
                case "author" : post.setAuthor((String) value);
                                break;
                default: throw new IllegalArgumentException("Field does not exists");
            }
        });
        return modelMapper.map(postRepository.save(post), PostDto.class);
    }
}
