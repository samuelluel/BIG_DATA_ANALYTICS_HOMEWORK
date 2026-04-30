person = {
    "name": "Stelios",
    "age": 20, # I wish
    "city": "London"
}

print(person["name"])

person["job"] = "developer"
person["city"] = "Athens"

del person["city"]

for key, value in person.items():
    print(key, value)

import csv 

with open("movies.csv", "r") as file:
    reader = csv.DictReader(file)
    for row in reader:
        print(row)

import csv

with open("movies.csv", "r") as file:
    reader = csv.DictReader(file)
    for row in reader:
        print(row["genres"])

import csv

count = 0

with open("movies.csv", "r") as file:
    reader = csv.DictReader(file)
    for row in reader:
        if row["year"] == "2020":
            count += 1
print(count)

import csv

with open("movies.csv", "r") as file:
    reader = csv.DictReader(file)
    for row in reader:
      if "Action" in row["genres"]:
         print(row)
         break
      
import csv

# open file
with open("movies.csv", "r") as file:
    reader = csv.DictReader(file)

    # 1. print field names
    print(reader.fieldnames)

    count = 0
    usa_count = 0

    first_exact = None
    first_contains = None

    for row in reader:
        # 2. print first 5 rows
        if count < 5:
            print(row)

        # 3. count USA movies
        if row["country"] == "USA":
            usa_count += 1

        # 4. first movie EXACTLY Action
        if first_exact is None and row["genres"] == "Action":
            first_exact = row

        # 5. first movie containing Action
        if first_contains is None and "Action" in row["genres"]:
            first_contains = row

        count += 1

    print("USA movies:", usa_count)
    print("Exact Action:", first_exact)
    print("Contains Action:", first_contains)
# #6
# DictReader is better because it lets us access columns by name (e.g. row["genres"])
# instead of index numbers, which makes code easier to read and less error-prone.

#7
# Time complexity: O(n) because we loop through all rows once
# Space complexity: O(1) because we only store a few variables, not the whole dataset
import csv
print("\n--- Incomplete dataset ---")

with open("data/movies_incomplete/movies.csv", "r") as file:
    reader = csv.DictReader(file)

    votes_total = 0
    votes_count = 0

    for row_number, row in enumerate(reader, start=2):
        for column, value in row.items():
            if value == "":
                print("Missing data at row:", row_number, "column:", column)

        try:
            votes = int(row["votes"])
            votes_total += votes
            votes_count += 1
        except ValueError:
            pass

    print("Average votes:", votes_total / votes_count)

# The naive script fails because missing votes are empty strings, so int("") causes a ValueError.
# The fix is to use try/except and only include valid numeric votes in the average.