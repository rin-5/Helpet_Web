package com.ieselrincon.jvr.Helpet.service;

import com.ieselrincon.jvr.Helpet.dto.ReplyDto;
import com.ieselrincon.jvr.Helpet.entities.Post;
import com.ieselrincon.jvr.Helpet.entities.Reply;
import com.ieselrincon.jvr.Helpet.entities.User;
import com.ieselrincon.jvr.Helpet.repository.PostRepository;
import com.ieselrincon.jvr.Helpet.repository.ReplyRepository;
import com.ieselrincon.jvr.Helpet.repository.UserRepository;
import org.jspecify.annotations.NonNull;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;


    @Service
    public class ReplyService {
        private final ReplyRepository replyRepository;
        private final PostRepository postRepository;
        private final UserRepository userRepository;

        public ReplyService(ReplyRepository replyRepository, PostRepository postRepository, UserRepository userRepository) {
            this.replyRepository = replyRepository;
            this.postRepository = postRepository;
            this.userRepository = userRepository;
        }

        public Page<Reply> getRepliesByPostId(Integer postId, int page, int size) {
            Pageable pageable = PageRequest.of(page, size, Sort.by("id").ascending());
            return replyRepository.findByIdPost_Id(postId, pageable);
        }

        public Reply getReplyById(Integer id) {
            return replyRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Reply not found"));
        }

        public Reply createReply(ReplyDto.replyPayload payload) {
            var reply = new Reply();
            reply.setId(null);
            return setReplyParams(payload, reply);
        }

        @NonNull
        private Reply setReplyParams(ReplyDto.replyPayload payload, Reply reply) {
            Post parentPost = postRepository.findById(payload.idPost())
                    .orElseThrow(() -> new RuntimeException("Cannot reply: Post not found"));
            User user = userRepository.findById(payload.idUser())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            reply.setIdPost(parentPost);
            reply.setIdUser(user);
            reply.setText(payload.text());

            return replyRepository.save(reply);
        }

        public Reply updateReply(Integer id, ReplyDto.replyPayload payload) {
            Reply reply = replyRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Reply not found"));
            return setReplyParams(payload, reply);
        }

        public void deleteReply(Integer id) {
            replyRepository.deleteById(id);
        }
    }
