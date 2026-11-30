
import {
  Gamepad2,
  Search,
  Plus,
  Settings,
  Play,
  FolderOpen,
  Clock,
  Heart,
  MoreHorizontal,
  Monitor,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const games = [
  { name: "Super Mario Bros.", year: "1985", genre: "Platformer", icon: "🍄" },
  { name: "Contra", year: "1987", genre: "Action", icon: "🎯" },
  { name: "Pac-Man", year: "1980", genre: "Arcade", icon: "🟡" },
  { name: "The Legend of Zelda", year: "1986", genre: "Adventure", icon: "🗡️" },
  { name: "Mega Man 2", year: "1988", genre: "Action", icon: "🤖" },
  { name: "Tetris", year: "1989", genre: "Puzzle", icon: "🧩" },
];

export default function App() {
  return (
    <div className="min-h-screen">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-60 shrink-0 border-r p-5 md:flex md:flex-col">
          <div className="mb-8 flex items-center gap-3">
            <Gamepad2 className="size-7" />
            <div>
              <h1 className="font-bold">NES PLAYER</h1>
              <p className="text-sm text-muted-foreground">Retro gaming</p>
            </div>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">
            Library
          </p>

          <nav className="flex flex-col gap-1">
            <Button variant="secondary" className="justify-start gap-3">
              <Gamepad2 className="size-4" />
              All Games
            </Button>

            <Button variant="ghost" className="justify-start gap-3">
              <Clock className="size-4" />
              Recently Played
            </Button>

            <Button variant="ghost" className="justify-start gap-3">
              <Heart className="size-4" />
              Favorites
            </Button>
          </nav>

          <Separator className="my-6" />

          <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">
            System
          </p>

          <Button variant="ghost" className="justify-start gap-3">
            <Settings className="size-4" />
            Settings
          </Button>

          <div className="mt-auto rounded-lg border p-3">
            <div className="flex items-center gap-2 text-sm">
              <Monitor className="size-4" />
              NES Emulator
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Ready to play</p>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 p-5 md:p-8">

          {/* Header */}
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Your Library</h2>
              <p className="text-sm text-muted-foreground">
                Your classic games, all in one place.
              </p>
            </div>

            <Button className="gap-2">
              <Plus className="size-4" />
              Import ROM
            </Button>
          </header>

          {/* Featured section */}
          <Card className="mb-8">
            <CardContent className="flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center">
              <div>
                <Badge className="mb-3">Retro Collection</Badge>
                <h3 className="text-2xl font-bold">Ready to play?</h3>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Import your NES ROM files and start playing your favorite classics.
                </p>

                <Button variant="outline" className="mt-4 gap-2">
                  <FolderOpen className="size-4" />
                  Browse ROMs
                </Button>
              </div>

              <div className="hidden text-7xl sm:block">🎮</div>
            </CardContent>
          </Card>

          {/* Games heading and search */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold">All Games</h3>
              <p className="text-sm text-muted-foreground">
                {games.length} games in library
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search games..."
                className="pl-9"
              />
            </div>
          </div>

          {/* Game grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {games.map((game) => (
              <Card key={game.name}>
                <CardContent className="p-0">
                  <div className="flex aspect-[16/10] items-center justify-center">
                    <span className="text-6xl">{game.icon}</span>
                  </div>

                  <div className="p-4">
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold">{game.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {game.year} · {game.genre}
                        </p>
                      </div>

                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </div>

                    <Button className="w-full gap-2">
                      <Play className="size-4" />
                      Play
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Footer */}
          <footer className="mt-10 border-t pt-5 text-center text-sm text-muted-foreground">
            NES Player · Offline gaming experience
          </footer>
        </main>
      </div>
    </div>
  );
}
