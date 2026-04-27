# import csv

# with open("movies.csv", "r", newline="", encoding="utf-8") as file:
#     reader = csv.reader(file)
#     for row in reader:
#         print(row)



# import csv

# with open("movies.csv", "r", newline="", encoding="utf-8") as file:
#     reader = csv.reader(file)
#     print(reader)

import csv

# with open("movies.csv", "r", newline="", encoding="utf-8") as file:
#     reader = csv.reader(file)
#     for row in reader:
#         print(row[4])


with open("movies.csv", "r", newline="", encoding="utf-8") as file:
    reader = csv.reader(file)

    header = next(reader)
    expected_columns = len(header)

    for i, row in enumerate(reader):
        if len(row) != expected_columns:
            print(f"Issue at row {i}: {row}")