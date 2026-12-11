package com.ieselrincon.jvr.Helpet.repository;

import com.ieselrincon.jvr.Helpet.entities.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.Optional;

public interface PostRepository extends JpaRepository<Post,Integer>, JpaSpecificationExecutor<Post> {
    Optional<Post> findById(int id);
}
