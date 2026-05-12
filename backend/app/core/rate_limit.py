import time
from collections import defaultdict, deque
from fastapi import Request, HTTPException


class InMemoryRateLimiter:
    def __init__(self):
        self.buckets = defaultdict(deque)

    def hit(self, key: str, limit: int, window_seconds: int) -> None:
        now = time.time()
        bucket = self.buckets[key]
        while bucket and now - bucket[0] > window_seconds:
            bucket.popleft()
        if len(bucket) >= limit:
            raise HTTPException(status_code=429, detail="Rate limit exceeded. Please try again later.")
        bucket.append(now)


limiter = InMemoryRateLimiter()


def rate_limit(limit: int, window_seconds: int):
    async def dependency(request: Request):
        client = request.client.host if request.client else "unknown"
        limiter.hit(f"{client}:{request.url.path}", limit, window_seconds)
    return dependency
