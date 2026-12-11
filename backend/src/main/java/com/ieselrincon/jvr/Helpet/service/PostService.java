package com.ieselrincon.jvr.Helpet.service;

import com.ieselrincon.jvr.Helpet.dto.PostDto;
import com.ieselrincon.jvr.Helpet.entities.Post;
import com.ieselrincon.jvr.Helpet.entities.User;
import com.ieselrincon.jvr.Helpet.repository.PostRepository;
import com.ieselrincon.jvr.Helpet.repository.UserRepository;
import jakarta.persistence.criteria.Predicate;
import org.jspecify.annotations.NonNull;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class PostService {
    private final PostRepository postRepository;
    private final UserRepository userRepository;

    public PostService(PostRepository postRepository, UserRepository userRepository) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
    }

    public Page<Post> getAllPosts(String searchTerm, int page, int size) {
        Specification<Post> spec = (root, query, cb) -> {
            if (searchTerm == null || searchTerm.trim().isEmpty()) {
                return cb.conjunction();
            }
            List<Predicate> predicates = new ArrayList<>();
            String pattern = "%" + searchTerm.toLowerCase().trim() + "%";

            predicates.add(cb.like(cb.lower(root.get("category")), pattern));
            predicates.add(cb.like(cb.lower(root.get("title")), pattern));

            return cb.or(predicates.toArray(new Predicate[0]));
        };
        // Sorting descending is usually preferred for forum/social posts so newest appear first
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return postRepository.findAll(spec, pageable);
    }

    public Post getPostById(long id) {
        return postRepository.findById(Math.toIntExact(id))
                .orElseThrow(() -> new RuntimeException("Post not found"));
    }

    public Post createPost(PostDto.postPayload payload) {
        var post = new Post();
        post.setId(null);
        return setPostParams(payload, post);
    }

    @NonNull
    private Post setPostParams(PostDto.postPayload payload, Post post) {
        // Fetches the User entity required by @ManyToOne idUser
        User user = userRepository.findById(payload.idUser())
                .orElseThrow(() -> new RuntimeException("User not found"));

        post.setIdUser(user);
        post.setCategory(payload.category());
        post.setTitle(payload.title());
        post.setDescription(payload.description());

        if (payload.imageUrl() != null && !payload.imageUrl().isEmpty()) {
            post.setImageUrl(payload.imageUrl());
        }

        return postRepository.save(post);
    }

    public Post updatePost(long id, PostDto.postPayload payload) {
        Post post = postRepository.findById(Math.toIntExact(id))
                .orElseThrow(() -> new RuntimeException("Post not found."));
        return setPostParams(payload, post);
    }

    public void deletePost(long id) {
        postRepository.deleteById(Math.toIntExact(id));
    }
}
