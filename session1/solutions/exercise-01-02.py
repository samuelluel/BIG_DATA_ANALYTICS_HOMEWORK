data = [10, 20, 30, 40, 50]

count = 0
for item in data:
    count += 1

print(count)

from exercise_01_02_lib import my_len
print(my_len([10, 20, 30]))

data = [10, 20, 30, 40, 50]

total = 0

for num in data:
    total += num
print(total)

data = [10, 20, 30, 40, 50]

# We use `pointer` as an index counter (starting at 0).
pointer = 0
for item in data:
    if item == 30:
        print(pointer)
        break
    pointer += 1

data = [10, 20, 30, 40, 50]

for i in range(len(data)):
    print(i)

matrix = [
    [10, 20],
    [30, 40]
]

for row in matrix:
    print(row)
    for value in row:
        print(value)


matrix = [
    [10, 20],
    [30, 40]
]

row_index = 0
col_index = 0

for row in matrix:
    print("row:", row_index)
    for value in row:
        print("col:", col_index, "value:", value)
        col_index += 1
    # Reset col_index for each new row.
    col_index = 0
    row_index += 1