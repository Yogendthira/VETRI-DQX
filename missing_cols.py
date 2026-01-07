import pandas as pd

# Load your Excel file
file_path = r'D:\VETRI-DQX-main\Company_Issues(Company_Issues) (1).xlsx'
df = pd.read_excel(file_path)

# Count missing values per column
missing_counts = df.isnull().sum()

# Print missing counts for all columns
print("===== Missing Values Per Column =====")
print(missing_counts)
