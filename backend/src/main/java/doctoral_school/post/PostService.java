package doctoral_school.post;

import doctoral_school.post.dto.v1.PostDTO;
import doctoral_school.postCategory.PostCategory;
import doctoral_school.postCategory.PostCategoryRepository;
import doctoral_school.user.User;
import doctoral_school.user.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PostService {
    private final PostRepository postRepository;
    private final PostMapper postMapper;
    private final UserRepository userRepository;
    private final PostCategoryRepository postCategoryRepository;

    public PostService(
            PostRepository postRepository,
            PostMapper postMapper,
            UserRepository userRepository,
            PostCategoryRepository postCategoryRepository
    ) {
        this.postRepository = postRepository;
        this.postMapper = postMapper;
        this.userRepository = userRepository;
        this.postCategoryRepository = postCategoryRepository;
    }

    public PostDTO convertToDTO(Post post){return postMapper.toPostDTO(post);}

    public List<PostDTO> getAllPostsDTO() {
        return postRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    public PostDTO getPostDTOById(Long postId){
        var post = postRepository.findById(postId)
                .orElseThrow(() -> new IllegalArgumentException("Příspěvek nebyl nalezen"));
        return convertToDTO(post);
    }

    private void applyPostFields(Post post, PostDTO postDTO) {
        post.setName(postDTO.getName());
        post.setDescription(postDTO.getDescription());

        if (postDTO.getCategory() != null && postDTO.getCategory().getPostCategoryId() != null) {
            PostCategory category = postCategoryRepository.findById(postDTO.getCategory().getPostCategoryId())
                    .orElseThrow(() -> new IllegalArgumentException("Kategorie nebyla nalezena"));
            post.setCategory(category);
        } else {
            throw new IllegalArgumentException("Kategorie musí být vybrána");
        }

        post.setPostType(postDTO.getPostType());
        post.setPaymentType(postDTO.getPaymentType());
    }

    @Transactional
    public PostDTO addPost(PostDTO postDTO, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("Uživatel neexistuje"));
        Post post = new Post();
        applyPostFields(post, postDTO);
        post.setUser(user);

        Post newPost = postRepository.save(post);
        return convertToDTO(newPost);
    }

    @Transactional
    public PostDTO updatePost(Long postId, PostDTO postDTO, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("Tento uživatel neexistuje"));
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new IllegalArgumentException("Tento příspěvek neexistuje"));

        if (!user.getUserId().equals(post.getUser().getUserId())) {
            throw new SecurityException("Příspěvek může upravit jen autor");
        }

        applyPostFields(post, postDTO);
        Post updatedPost = postRepository.save(post);
        return convertToDTO(updatedPost);
    }

    @Transactional
    public void deletePost(Long postId, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("Tento uživatel neexistuje"));
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new IllegalArgumentException("Tento příspěvek neexistuje"));

        if(!user.getUserId().equals(post.getUser().getUserId())) {
            throw new SecurityException("Příspěvek může smazat jen autor");
        }

        postRepository.delete(post);
    }
}
