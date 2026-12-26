package db

import (
	"argar/models"
	"context"
	"log/slog"

	"github.com/jackc/pgx/v5"
)

func GetAllChats(logger *slog.Logger) []models.Chat {
	ctx := context.Background()

	conn, err := pgx.Connect(ctx, GetConnectionString(logger))
	if err != nil {
		logger.Error("failed to connect to database", "error", err)
		return nil
	}
	defer conn.Close(ctx)

	rows, err := conn.Query(ctx, "SELECT * FROM chats")
	if err != nil {
		logger.Error("failed to query chats", "error", err)
		return nil
	}
	defer rows.Close()

	chats, err := pgx.CollectRows(rows, pgx.RowToStructByName[models.Chat])
	if err != nil {
		logger.Error("failed to scan chats", "error", err)
		return nil
	}

	return chats
}
