package com.dragonslayer.hub.api;

import java.time.Instant;
import java.util.List;
import java.util.Map;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/leaderboard")
public class LeaderboardController {
    private final JdbcTemplate jdbc;

    public LeaderboardController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public record ScoreSubmission(
        @NotBlank @Size(max = 18) String playerName,
        @Min(0) @Max(9999) int score
    ) {}

    @GetMapping
    public List<Map<String, Object>> topTen() {
        return jdbc.queryForList("""
            select player_name as name, score, created_at as date
            from astravoid.leaderboard
            order by score desc, created_at asc
            limit 10
            """);
    }

    @PostMapping
    public Map<String, Object> submit(@Valid @RequestBody ScoreSubmission submission) {
        String name = submission.playerName().trim();
        if (name.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Player name is required");
        }

        Map<String, Object> saved = jdbc.queryForMap("""
            insert into astravoid.leaderboard (player_name, score)
            values (?, ?)
            returning id, player_name as name, score, created_at as date
            """, name, submission.score());

        return Map.of(
            "status", "saved",
            "entry", saved,
            "timestamp", Instant.now().toString()
        );
    }
}
