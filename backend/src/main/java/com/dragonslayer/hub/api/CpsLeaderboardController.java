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
@RequestMapping("/api/cps-leaderboard")
public class CpsLeaderboardController {
    private final JdbcTemplate jdbc;

    public CpsLeaderboardController(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public record CpsSubmission(
        @NotBlank @Size(max = 18) String playerName,
        @Min(0) @Max(6000) int clicks,
        int durationSeconds
    ) {}

    @GetMapping
    public List<Map<String, Object>> topTen() {
        return jdbc.queryForList("""
            select player_name as name, clicks, duration_seconds as duration,
                   cps, created_at as date
            from astravoid.cps_leaderboard
            order by cps desc, created_at asc
            limit 10
            """);
    }

    @PostMapping
    public Map<String, Object> submit(@Valid @RequestBody CpsSubmission submission) {
        String name = submission.playerName().trim();
        if (name.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Player name is required");
        }
        if (!List.of(5, 10, 30, 60).contains(submission.durationSeconds())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid test duration");
        }

        Map<String, Object> saved = jdbc.queryForMap("""
            insert into astravoid.cps_leaderboard (player_name, clicks, duration_seconds)
            values (?, ?, ?)
            returning id, player_name as name, clicks, duration_seconds as duration,
                      cps, created_at as date
            """, name, submission.clicks(), submission.durationSeconds());

        return Map.of(
            "status", "saved",
            "entry", saved,
            "timestamp", Instant.now().toString()
        );
    }
}
