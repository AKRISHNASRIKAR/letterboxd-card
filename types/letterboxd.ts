export interface Film {
  slug:      string
  name:      string
  rating:    string
  year:      string
  posterUrl: string
}

export interface LetterboxdStats {
  username:    string
  displayName: string
  memberSince: string
  avatar:      string
  stats: {
    totalFilms: number
    thisYear:   number
    following:  number
    followers:  number
    lists:      number
  }
  thisYearInfo?: {
    year: number
    accuracy: "exact" | "lower_bound" | "unavailable"
    source: "profile" | "browser" | "rss" | null
    browser?: {
      status: "success" | "blocked" | "failed" | "unavailable" | "disabled" | "busy" | "count_missing"
      durationMs: number
      version?: string
      httpStatus?: number
    }
    reason?: "profile_blocked" | "profile_fetch_failed" | "profile_count_missing"
  }
  recentFilms: Film[]
  fetchedAt:   number
  /** Counts Letterboxd would not give us this time. Never shown as 0. */
  unavailable?: CountField[]
  /** When some counts came from an earlier complete fetch, that fetch's time. */
  countsFrom?: number
}

export type CountField = "totalFilms" | "following" | "followers" | "lists"
