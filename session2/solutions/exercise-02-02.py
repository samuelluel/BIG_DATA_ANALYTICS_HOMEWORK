movies = [
    {
        "title": "Howl's Moving Castle",
        "year": "2004",
        "director": "Hayao Miyazaki",
        "music_by": "",
    },
    {
        "title": "Kiki's Delivery Service",
        "year": "",
        "director": "Hayao Miyazaki",
        "music_by": "Joe Hisaishi",
    },
]

for i, movie in enumerate(movies, start=1):
    for key, value in movie.items():
        if value.strip() == "":
            print(f"Record {i} missing field: {key}")

for i, movie in enumerate(movies, start=1):
    if movie["music_by"].strip() == "":
        print(f"Record {i} missing field: music_by")
    if movie["year"].strip() == "":
        print(f"Record {i} missing field: year")

if movies[0]["music_by"].strip() == "":
    movies[0]["music_by"] = "Joe Hisaishi"

if movies[1]["year"].strip() == "":
    movies[1]["year"] = "1989"

print(movies)

original_movies = [movie.copy() for movie in movies]
cleaned_movies = [movie.copy() for movie in movies]

if cleaned_movies[0]["music_by"].strip() == "":
    cleaned_movies[0]["music_by"] = "Joe Hisaishi"

if cleaned_movies[1]["year"].strip() == "":
    cleaned_movies[1]["year"] = "1989"

print("Original:", original_movies)
print("Cleaned:", cleaned_movies)

import json

with open("movies_clean.json", "w", encoding="utf-8") as file:
    json.dump(cleaned_movies, file, ensure_ascii=False, indent=2)

print("Saved: movies_clean.json")


import csv

input_file = "studio_ghibli_movies.csv"
output_file = "studio_ghibli_movies_clean.csv"

movies = []

# 1. Load data
with open(input_file, "r") as file:
    reader = csv.DictReader(file)
    
    for line_number, row in enumerate(reader, start=2):
        
        # 2. Find missing values
        for column, value in row.items():
            if value.strip() == "":
                print("Missing:", column, "| Line:", line_number, "| Movie:", row["title"])
        
        movies.append(row)

# 3. Fix missing values
for movie in movies:
    if movie["year"].strip() == "":
        movie["year"] = "1986"   # or any reasonable default
    
    if movie["music_by"].strip() == "":
        movie["music_by"] = "Joe Hisaishi"

# 4. Calculate stats
total_year = 0
count_year = 0
miyazaki_count = 0

for movie in movies:
    # average year
    try:
        total_year += int(movie["year"])
        count_year += 1
    except:
        pass

    # count Miyazaki
    if "Miyazaki" in movie["director"]:
        miyazaki_count += 1

print("Average year:", total_year / count_year)
print("Miyazaki movies:", miyazaki_count)

# 5. Save cleaned data
with open(output_file, "w", newline="") as file:
    writer = csv.DictWriter(file, fieldnames=movies[0].keys())
    writer.writeheader()
    writer.writerows(movies)

# 6. Re-check missing values
missing_count = 0

for movie in movies:
    for value in movie.values():
        if value.strip() == "":
            missing_count += 1

print("Remaining missing values:", missing_count)