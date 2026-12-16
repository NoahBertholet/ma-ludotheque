CREATE TABLE "games" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"publisher" text NOT NULL,
	"max_players" integer NOT NULL,
	"duration" integer NOT NULL,
	"rules" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
