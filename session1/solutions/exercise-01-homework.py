import csv

filename = "movies.csv"

with open(filename, "r", newline="", encoding="utf-8") as file:
    reader = csv.reader(file)
    rows = list(reader)

header = rows[0]
data_rows = rows[1:]

print("Number of data rows:", len(data_rows))
print("Number of columns:", len(header))

print("\nFirst 3 rows including header:")
for row in rows[:3]:
    print(row)

genres_index = header.index("genres")
rating_index = header.index("rating_imdb")
runtime_index = header.index("runtime_min")

print("\nFirst movie with Action genre:")
for row in data_rows:
    if "Action" in row[genres_index]:
        print(row)
        break

rating_total = 0
rating_count = 0

for row in data_rows:
    try:
        rating = float(row[rating_index])
        rating_total += rating
        rating_count += 1
    except ValueError:
        pass

average_rating = rating_total / rating_count
print("\nAverage IMDb rating:", average_rating)

runtime_total = 0
runtime_count = 0

for row in data_rows:
    try:
        runtime = float(row[runtime_index])
        runtime_total += runtime
        runtime_count += 1
    except ValueError:
        pass

average_runtime = runtime_total / runtime_count
print("Average runtime:", average_runtime)

high_rating_count = 0

for row in data_rows:
    try:
        rating = float(row[rating_index])
        if rating >= 8.0:
            high_rating_count += 1
    except ValueError:
        pass

print("Movies with IMDb rating >= 8.0:", high_rating_count)

print("\nComplexity:")
print("First-match search: Time O(n), Space O(1)")
print("Average computation: Time O(n), Space O(1)")