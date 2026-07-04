# BriefMate — Test Plan

> **Version:** 1.0  
> **Date:** 2026-07-03  
> **Scope:** Auth, Transcription, Error Handling, Edge Cases

---

## 1. Auth Flow

### 1.1 Registration
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Register with valid email + password | POST `/api/auth/register` with valid credentials | 201, user created, JWT returned |
| Register with duplicate email | Same email twice | 409 Conflict, meaningful error |
| Register with weak password | Password < 8 chars | 400, validation error |
| Register with invalid email | `not-an-email` | 400, validation error |
| Register with missing fields | Empty body | 400, validation error |

### 1.2 Login
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Login with correct credentials | POST `/api/auth/login` | 200, JWT returned |
| Login with wrong password | Correct email, wrong password | 401 Unauthorized |
| Login with unregistered email | Email not in DB | 401 Unauthorized |
| Login with empty body | No payload | 400, validation error |
| Login rate-limiting | 10 rapid attempts | 429 Too Many Requests (if implemented) |

### 1.3 Protected Routes
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Access with valid JWT | Bearer token in header | 200, data returned |
| Access with expired JWT | Expired token | 401 Unauthorized |
| Access with malformed JWT | `Bearer garbage` | 401 Unauthorized |
| Access without token | No Authorization header | 401 Unauthorized |
| Access with revoked token | Token revoked on logout | 401 Unauthorized |

### 1.4 Session Management
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Logout invalidates token | POST `/api/auth/logout` | 200, token blacklisted |
| Refresh token flow | POST `/api/auth/refresh` | 200, new JWT |
| Concurrent sessions | Same user, two tokens | Both valid until logout |

---

## 2. Transcription Flow

### 2.1 File Upload
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Upload valid audio file (MP3) | POST `/api/transcribe` with .mp3 | 202 Accepted, job ID returned |
| Upload valid audio file (WAV) | .wav file | 202 Accepted |
| Upload valid audio file (M4A) | .m4a file | 202 Accepted |
| Upload with valid URL | POST with `url` field | 202 Accepted, job downloads URL |
| Paste YouTube URL | Video URL | 202 Accepted, transcript queued |

### 2.2 View Results
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Poll pending job | GET `/api/transcribe/:id` | 200, status `processing` |
| Poll completed job | After transcription finishes | 200, status `completed`, transcript body |
| Poll failed job | If transcription failed | 200, status `failed`, error message |
| View all user transcriptions | GET `/api/transcribe` | 200, paginated list |
| View non-existent job | Invalid job ID | 404 Not Found |

### 2.3 Transcription Accuracy
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Clear speech transcript | Short phrase, no noise | Text matches expected |
| Punctuation handling | Speech includes pauses | Punctuation present |
| Speaker diarization | Two speakers | Labels `[speaker_0]`, `[speaker_1]` |

---

## 3. Error Handling

### 3.1 Invalid Inputs
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Upload unsupported format | `.exe`, `.zip` | 400, format not supported |
| Upload empty file | 0-byte file | 400, empty file |
| Upload file exceeding size limit | 500MB+ file | 413 Payload Too Large |
| Invalid URL format | `not-a-url` | 400, invalid URL |
| Non-existent URL | `https://example.com/404.mp3` | 400, URL unreachable |
| XSS in job name | `<script>alert('xss')</script>` | Sanitized, no script execution |

### 3.2 API Failures
| Test | Description | Expected Result |
|------|-------------|-----------------|
| External transcription API down | Mock 503 from provider | Job marked `failed`, user notified |
| Database connection lost | Simulate DB outage | 503, graceful error page |
| Rate limit exceeded | Rapid requests | 429, retry-after header |

### 3.3 Network / Concurrency
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Request timeout | Large file, slow upload | 408 or 503, connection closed |
| Interrupted upload | Drop connection mid-upload | No partial file saved |

---

## 4. Edge Cases

### 4.1 Empty / Boundary
| Test | Description | Expected Result |
|------|-------------|-----------------|
| 1-second audio clip | Very short file | Transcribed (or meaningful error) |
| 3-hour audio file | Very long file | Job queues, processes eventually |
| Silent audio file | No speech | Empty transcript, not an error |
| Single-word file | One word | Correct transcription |
| Non-speech audio | Music, background noise | Empty or low-confidence transcript |

### 4.2 Large Files
| Test | Description | Expected Result |
|------|-------------|-----------------|
| 1MB audio file | Small but valid | Normal processing |
| 100MB audio file | Near limit | Normal processing |
| 250MB audio file | Over default limit | 413 or chunked processing |

### 4.3 Concurrent Access
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Two users upload simultaneously | Both authenticated, same moment | Both queued, no data races |
| User views transcription while job is processing | GET during processing | Status `processing`, no stale data |
| User deletes account while transcription in progress | DELETE `/api/auth/account` | Jobs cancelled, cleanup runs |
| Same file uploaded by two different users | Duplicate content | Separate job IDs, isolated |

### 4.4 Multi-language / Unicode
| Test | Description | Expected Result |
|------|-------------|-----------------|
| Spanish audio | Español | Transcribed correctly |
| CJK characters | Chinese text in filename | No encoding errors |
| Emoji in transcription result | 😀 in output | Preserved in response |
| RTL text | Arabic, Hebrew | Orientation preserved |

---

## 5. Performance & Security

### 5.1 Performance Baselines
- API response time < 500ms (p95, excluding transcription)
- Job polling < 200ms
- Paginated list returns < 1000 results per page
- Max file upload: 200MB (configurable)

### 5.2 Security Checks
- All endpoints behind auth (except register/login)
- JWT secret rotation possible
- Input sanitization on all user-facing strings
- CORS restricted to allowed origins
- File upload size and type validation server-side
- No SQL injection (Drizzle ORM params)
- Rate limiting on auth endpoints

---

## 6. Test Tooling

| Layer | Tool | Purpose |
|-------|------|---------|
| Unit tests | Vitest | API handlers, services, utilities |
| Component tests | Vitest + React Testing Library | Frontend components |
| Integration tests | Vitest + supertest | API endpoints (with DB) |
| E2E tests | Playwright | Full user flows (future) |
| Coverage | Vitest `--coverage` | Track test coverage by module |

**Smoke tests** are defined per app to verify the module loads and exports correctly.
**Pre-commit hook:** `lint-staged` runs ESLint + Prettier + Vitest (relevant files).