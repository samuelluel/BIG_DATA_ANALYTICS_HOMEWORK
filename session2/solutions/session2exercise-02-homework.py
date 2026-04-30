import json
import os
from urllib.error import HTTPError
from urllib.request import Request, urlopen


def ask_gemini(prompt, model_name="gemini-2.5-flash"):
    # Read your API key from the environment.
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("GEMINI_API_KEY is not set")

    # Build the remote Gemini endpoint URL.
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"{model_name}:generateContent"
    )

    # Prepare the request body with your prompt.
    payload = {
        "contents": [
            {
                "parts": [{"text": prompt}]
            }
        ]
    }

    # Create an HTTP POST request with JSON payload and API key.
    request = Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )

    # Send request, parse JSON response, and return only model text.
    # If quota/rate limit is reached, show a student-friendly message.
    try:
        with urlopen(request, timeout=60) as response:
            data = json.loads(response.read().decode("utf-8"))
    except HTTPError as err:
        if err.code == 429:
            raise RuntimeError(
                "Gemini rate/limit reached. Please wait a minute and try again."
            ) from err
        raise

    return data["candidates"][0]["content"]["parts"][0]["text"].strip()

answer = ask_gemini("world population in 2026")
print(answer)



import csv

with open("studio_ghibli_movies.csv", "r") as file:
    reader = csv.DictReader(file)
    movies = list(reader)

filled_count = 0

for movie in movies:
    if movie["year"].strip() == "":
        prompt = f"Return only the 4-digit release year for the Studio Ghibli movie '{movie['title']}'"
        answer = ask_gemini(prompt)
        movie["year"] = answer.strip()[:4]
        filled_count += 1

    if movie["music_by"].strip() == "":
        prompt = f"Who composed the music for Studio Ghibli movie '{movie['title']}'"
        answer = ask_gemini(prompt)
        movie["music_by"] = answer.strip()
        filled_count += 1

with open("studio_ghibli_movies_ai_clean.csv", "w", newline="") as file:
    writer = csv.DictWriter(file, fieldnames=movies[0].keys())
    writer.writeheader()
    writer.writerows(movies)

remaining_missing = 0

for movie in movies:
    for key, value in movie.items():
        if value.strip() == "":
            remaining_missing += 1
            print("Still missing:", key, "| Movie:", movie["title"])

print("Values filled by AI:", filled_count)
print("Remaining missing:", remaining_missing)
