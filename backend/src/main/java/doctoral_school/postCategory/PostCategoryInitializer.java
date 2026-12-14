package doctoral_school.postCategory;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Configuration
public class PostCategoryInitializer {

    private static final List<String> DEFAULT_CATEGORIES = List.of(
            "Statistika",
            "AI",
            "Metodologie",
            "Publikování",
            "Programování",
            "Studium jazyka",
            "Laboratoře",
            "Grafika",
            "Jiné"
    );

    @Bean
    @Order(1)
    CommandLineRunner initCategories(PostCategoryRepository repository) {
        return args -> {
            Set<String> existingNames = repository.findAll().stream()
                    .map(cat -> cat.getName().toLowerCase())
                    .collect(Collectors.toSet());

            List<PostCategory> missingCategories = DEFAULT_CATEGORIES.stream()
                    .filter(name -> !existingNames.contains(name.toLowerCase()))
                    .map(name -> new PostCategory(null, name, true))
                    .toList();

            if (!missingCategories.isEmpty()) {
                repository.saveAll(missingCategories);
            }
        };
    }
}
